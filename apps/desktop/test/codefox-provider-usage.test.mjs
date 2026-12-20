import assert from "node:assert/strict";
import test from "node:test";
import { fork } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { register } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const desktopRoot = join(here, "..");
const hostProcessEntry = join(desktopRoot, "electron/main/plugin-host-process.mjs");

register(pathToFileURL(join(here, "helpers/ts-import-hooks.mjs")));
const {
  PluginRuntime,
  normalizeProviderUsageResult,
  providerUsageScopeMatches,
} = await import("../electron/main/plugin-runtime.ts");

function forkPluginProcess({ entry }) {
  const child = fork(entry, [], { stdio: ["ignore", "pipe", "pipe", "ipc"] });
  return {
    postMessage: (message) => {
      if (child.connected) child.send(message);
    },
    onMessage: (handler) => child.on("message", handler),
    onExit: (handler) => child.on("exit", (code) => handler(code ?? 0)),
    kill: () => child.kill(),
  };
}

function writeUsagePlugin(t, { id = "demo.usage", main, permissions = ["provider.usage"] }) {
  const dir = mkdtempSync(join(tmpdir(), "codefox-provider-usage-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(
    join(dir, "manifest.json"),
    JSON.stringify({
      schemaVersion: 1,
      id,
      name: `Plugin ${id}`,
      version: "0.1.0",
      main: "main.js",
      permissions,
      contributes: {
        providerUsage: [{ id: "opencode-go", vendorKeys: ["opencode-go"] }],
      },
    }),
    "utf8",
  );
  writeFileSync(join(dir, "main.js"), main, "utf8");
  return dir;
}

test("provider usage scope matching and result normalization", () => {
  assert.equal(
    providerUsageScopeMatches({ id: "a", vendorKeys: ["opencode-go"] }, { providerId: "row", vendorKey: "opencode-go" }),
    true,
  );
  assert.equal(
    providerUsageScopeMatches({ id: "a", vendorKeys: ["opencode-go"] }, { providerId: "row", vendorKey: "deepseek" }),
    false,
  );
  assert.equal(providerUsageScopeMatches({ id: "a" }, { providerId: "row" }), false);
  assert.equal(
    providerUsageScopeMatches({ id: "a", baseUrlPrefixes: ["https://opencode.ai/zen/go"] }, {
      providerId: "row",
      baseUrl: "https://opencode.ai/zen/go/v1",
    }),
    true,
  );

  assert.deepEqual(
    normalizeProviderUsageResult({
      rolling: { percent: 140, resetSec: -3.2 },
      weekly: { percent: "bad", resetSec: 10 },
      monthly: null,
    }),
    { rolling: { percent: 100, resetSec: 0 }, weekly: null, monthly: null },
  );
  assert.equal(normalizeProviderUsageResult({}), null);
});

test("provider usage plugins cross the plugin process with their API key only when scoped", { timeout: 10_000 }, async (t) => {
  const runtime = new PluginRuntime({
    hostEntry: hostProcessEntry,
    spawnProcess: forkPluginProcess,
  });
  t.after(async () => {
    for (const loaded of runtime.listLoaded()) await runtime.unload(loaded.manifest.id);
  });
  const dir = writeUsagePlugin(t, {
    main: `module.exports = {
  onProviderUsage: async (request) => ({
    rolling: {
      percent: request.apiKey === "sk-secret" && request.contributionId === "opencode-go" ? 40 : 1,
      resetSec: 120,
    },
    weekly: { percent: 70, resetSec: 600 },
  }),
};
`,
  });
  await runtime.loadFromPath(dir, ["provider.usage"]);

  const result = await runtime.queryProviderUsage({
    providerId: "opencode-go",
    vendorKey: "opencode-go",
    baseUrl: "https://opencode.ai/zen/go/v1",
    apiKey: "sk-secret",
  });
  assert.equal(result?.pluginId, "demo.usage");
  assert.equal(result?.contributionId, "opencode-go");
  assert.equal(result?.usage.rolling?.percent, 40);
  assert.equal(result?.usage.weekly?.percent, 70);
  assert.equal(result?.usage.monthly, null);

  const unmatched = await runtime.queryProviderUsage({
    providerId: "other",
    vendorKey: "deepseek",
    baseUrl: "https://api.deepseek.com",
    apiKey: "sk-other",
  });
  assert.equal(unmatched, null);
});

test("bundled provider usage plugin fetches OpenCode Go usage through pi.net.fetch", async (t) => {
  const pluginPath = join(desktopRoot, "resources/plugins/pi.provider-usage/main.js");
  const mod = await import(pathToFileURL(pluginPath).href);
  const calls = [];
  let responder = () => ({
    status: 200,
    headers: {},
    bodyText: JSON.stringify({
      usage: {
        rolling: { percent: 12, resetsAt: new Date(Date.now() + 3_600_000).toISOString() },
        weekly: { percent: 34, resetInSec: 500 },
        monthly: { usagePercent: 56, resetInSec: 900 },
      },
    }),
  });
  const originalPi = globalThis.pi;
  t.after(() => {
    globalThis.pi = originalPi;
  });
  globalThis.pi = {
    net: {
      fetch: async (input) => {
        calls.push(input);
        return responder(input);
      },
    },
  };

  const result = await mod.onProviderUsage({
    contributionId: "opencode-go",
    provider: { id: "opencode-go", vendorKey: "opencode-go", baseUrl: "https://opencode.ai/inference/go/openai/v1" },
    apiKey: "sk-test",
  });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://opencode.ai/zen/go/v1/usage");
  assert.equal(calls[0].method, "GET");
  assert.equal(calls[0].headers.Authorization, "Bearer sk-test");
  assert.ok(calls[0].timeoutMs <= 10_000);
  assert.equal(result.rolling.percent, 12);
  assert.ok(result.rolling.resetSec > 3500 && result.rolling.resetSec <= 3600);
  assert.deepEqual(result.weekly, { percent: 34, resetSec: 500 });
  assert.deepEqual(result.monthly, { percent: 56, resetSec: 900 });

  responder = () => ({
    status: 200,
    headers: {},
    bodyText: JSON.stringify({
      rollingUsage: { usagePercent: 5, resetInSec: 10 },
      weeklyUsage: { usagePercent: 6, resetInSec: 20 },
      monthlyUsage: { usagePercent: 7, resetInSec: 30 },
    }),
  });
  const flat = await mod.onProviderUsage({
    contributionId: "opencode-go",
    provider: { id: "custom-row", vendorKey: "opencode-go", baseUrl: "https://opencode.ai/zen/go/v1" },
    apiKey: "sk-test",
  });
  assert.deepEqual(flat, {
    rolling: { percent: 5, resetSec: 10 },
    weekly: { percent: 6, resetSec: 20 },
    monthly: { percent: 7, resetSec: 30 },
  });

  responder = () => ({ status: 401, headers: {}, bodyText: "{}" });
  const denied = await mod.onProviderUsage({
    contributionId: "opencode-go",
    provider: { id: "opencode-go", vendorKey: "opencode-go", baseUrl: "https://opencode.ai/zen/go/v1" },
    apiKey: "sk-bad",
  });
  assert.equal(denied, null);

  const before = calls.length;
  const otherProvider = await mod.onProviderUsage({
    contributionId: "opencode-go",
    provider: { id: "opencode-zen", vendorKey: "opencode", baseUrl: "https://opencode.ai/zen/v1" },
    apiKey: "sk-test",
  });
  assert.equal(otherProvider, null);
  assert.equal(calls.length, before, "unsupported provider never reaches the network");

  const manifest = JSON.parse(
    await import("node:fs").then(({ readFileSync }) =>
      readFileSync(join(desktopRoot, "resources/plugins/pi.provider-usage/manifest.json"), "utf8"),
    ),
  );
  assert.equal(manifest.enabledByDefault, true);
  assert.ok(manifest.permissions.includes("provider.usage"));
  assert.deepEqual(manifest.net.domains, ["opencode.ai"]);
});

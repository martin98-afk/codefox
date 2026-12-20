import assert from "node:assert/strict";
import { createElement } from "react";
import test from "node:test";
import { slotSsr } from "./helpers/slot-ssr.mjs";
import { fork } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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
  normalizeProviderBalanceResult,
  normalizeProviderUsageResult,
  providerBalanceScopeMatches,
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
  assert.deepEqual(manifest.net.domains, [
    "opencode.ai",
    "api.deepseek.com",
    "api.siliconflow.cn",
    "copilot.tencent.com",
  ]);
});

test("provider balance scope matching and result normalization", () => {
  assert.equal(
    providerBalanceScopeMatches(
      { id: "a", vendorKeys: ["deepseek"] },
      { providerId: "row", vendorKey: "DeepSeek" },
    ),
    true,
  );
  assert.equal(
    providerBalanceScopeMatches(
      { id: "a", vendorKeys: ["deepseek"] },
      { providerId: "row", vendorKey: "siliconflow" },
    ),
    false,
  );
  assert.equal(
    providerBalanceScopeMatches(
      { id: "a", baseUrlPrefixes: ["https://copilot.tencent.com"] },
      { providerId: "row", baseUrl: "https://copilot.tencent.com/v2" },
    ),
    true,
  );
  assert.equal(providerBalanceScopeMatches({ id: "a" }, { providerId: "row" }), false);

  assert.deepEqual(normalizeProviderBalanceResult({ balance: 12.34, currency: "¥" }), {
    balance: 12.34,
    currency: "¥",
  });
  assert.deepEqual(normalizeProviderBalanceResult({ balance: 5 }), { balance: 5, currency: "" });
  assert.deepEqual(normalizeProviderBalanceResult({ hide: true, tooltip: "登录凭据失效" }), {
    hide: true,
    tooltip: "登录凭据失效",
  });
  assert.deepEqual(normalizeProviderBalanceResult({ hide: true }), { hide: true });
  assert.equal(normalizeProviderBalanceResult({ balance: "bad" }), null);
  assert.equal(normalizeProviderBalanceResult(null), null);
});

function writeBalancePlugin(t, { id = "demo.balance", main, permissions = ["provider.usage"] }) {
  const dir = mkdtempSync(join(tmpdir(), "codefox-provider-balance-"));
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
        providerBalance: [{ id: "deepseek", vendorKeys: ["deepseek"] }],
      },
    }),
    "utf8",
  );
  writeFileSync(join(dir, "main.js"), main, "utf8");
  return dir;
}

test("provider balance plugins cross the plugin process with their credential only when scoped", { timeout: 10_000 }, async (t) => {
  const runtime = new PluginRuntime({
    hostEntry: hostProcessEntry,
    spawnProcess: forkPluginProcess,
  });
  t.after(async () => {
    for (const loaded of runtime.listLoaded()) await runtime.unload(loaded.manifest.id);
  });
  const dir = writeBalancePlugin(t, {
    main: `module.exports = {
  onProviderBalance: async (request) => ({
    balance: request.apiKey === "sk-secret" && request.contributionId === "deepseek" ? 42.5 : 0,
    currency: "¥",
  }),
};
`,
  });
  await runtime.loadFromPath(dir, ["provider.usage"]);

  const result = await runtime.queryProviderBalance({
    providerId: "deepseek",
    vendorKey: "deepseek",
    baseUrl: "https://api.deepseek.com",
    apiKey: "sk-secret",
  });
  assert.equal(result?.pluginId, "demo.balance");
  assert.equal(result?.contributionId, "deepseek");
  assert.deepEqual(result?.balance, { balance: 42.5, currency: "¥" });

  const unmatched = await runtime.queryProviderBalance({
    providerId: "other",
    vendorKey: "opencode-go",
    apiKey: "sk-other",
  });
  assert.equal(unmatched, null);
});

test("bundled provider usage plugin fetches balances through pi.net.fetch", async (t) => {
  const pluginPath = join(desktopRoot, "resources/plugins/pi.provider-usage/main.js");
  const mod = await import(pathToFileURL(pluginPath).href);
  const calls = [];
  let responder = () => ({ status: 200, headers: {}, bodyText: "{}" });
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

  responder = () => ({
    status: 200,
    headers: {},
    bodyText: JSON.stringify({
      balance_infos: [{ currency: "CNY", total_balance: "12.50" }],
    }),
  });
  const deepseek = await mod.onProviderBalance({
    contributionId: "deepseek",
    provider: { id: "d", vendorKey: "deepseek", baseUrl: "https://api.deepseek.com" },
    apiKey: "sk-ds",
  });
  assert.equal(calls[0].url, "https://api.deepseek.com/user/balance");
  assert.equal(calls[0].method, "GET");
  assert.equal(calls[0].headers.Authorization, "Bearer sk-ds");
  assert.deepEqual(deepseek, { balance: 12.5, currency: "¥" });

  responder = () => ({
    status: 200,
    headers: {},
    bodyText: JSON.stringify({ code: 20000, data: { totalBalance: "7.25" } }),
  });
  const silicon = await mod.onProviderBalance({
    contributionId: "siliconflow",
    provider: { id: "s", vendorKey: "siliconflow", baseUrl: "https://api.siliconflow.cn/v1" },
    apiKey: "sk-sf",
  });
  assert.equal(calls[1].url, "https://api.siliconflow.cn/v1/user/info");
  assert.deepEqual(silicon, { balance: 7.25, currency: "¥" });

  responder = () => ({
    status: 200,
    headers: {},
    bodyText: JSON.stringify({
      code: 0,
      data: {
        Response: {
          Data: {
            Accounts: [
              { CycleCapacityRemainPrecise: 3.2 },
              { CycleCapacityRemainPrecise: 4.35 },
            ],
          },
        },
      },
    }),
  });
  const codebuddy = await mod.onProviderBalance({
    contributionId: "codebuddy",
    provider: { id: "c", vendorKey: "codebuddy", baseUrl: "https://copilot.tencent.com/v2" },
    apiKey: "access-token",
  });
  assert.equal(calls[2].url, "https://copilot.tencent.com/v2/billing/meter/get-user-resource");
  assert.equal(calls[2].method, "POST");
  assert.equal(calls[2].headers.Authorization, "Bearer access-token");
  assert.equal(calls[2].headers["X-Product-Code"], "codebuddy");
  const body = JSON.parse(calls[2].body);
  assert.equal(body.ProductCode, "p_tcaca");
  assert.deepEqual(body.Status, [0, 3]);
  assert.deepEqual(codebuddy, { balance: 7.6, currency: "" });

  responder = () => ({ status: 401, headers: {}, bodyText: "{}" });
  const denied = await mod.onProviderBalance({
    contributionId: "deepseek",
    provider: { id: "d", vendorKey: "deepseek" },
    apiKey: "sk-bad",
  });
  assert.equal(denied.hide, true);
  assert.ok(denied.tooltip);

  const before = calls.length;
  const other = await mod.onProviderBalance({
    contributionId: "deepseek",
    provider: { id: "x", vendorKey: "opencode", baseUrl: "https://opencode.ai/zen/go" },
    apiKey: "sk-x",
  });
  assert.equal(other, null);
  assert.equal(calls.length, before, "unsupported provider never reaches the network");
});

test("bundled CodeBuddy OAuth plugin signs in and refreshes through pi.net.fetch", { timeout: 15_000 }, async (t) => {
  const pluginPath = join(desktopRoot, "resources/plugins/pi.codebuddy/main.js");
  const mod = await import(pathToFileURL(pluginPath).href);
  const calls = [];
  const events = [];
  let tokenPolls = 0;
  let accountPolls = 0;
  const originalPi = globalThis.pi;
  t.after(() => {
    globalThis.pi = originalPi;
  });
  globalThis.pi = {
    net: {
      fetch: async (input) => {
        calls.push(input);
        if (input.url.includes("/v2/plugin/auth/state")) {
          return {
            status: 200,
            headers: {},
            bodyText: JSON.stringify({
              code: 0,
              data: { state: "st-1", authUrl: "https://copilot.tencent.com/auth?state=st-1" },
            }),
          };
        }
        if (input.url.includes("/v2/plugin/auth/token?state=")) {
          tokenPolls += 1;
          if (tokenPolls === 1) {
            return { status: 200, headers: {}, bodyText: JSON.stringify({ code: 11217, message: "not ready" }) };
          }
          return {
            status: 200,
            headers: {},
            bodyText: JSON.stringify({
              code: 0,
              data: { accessToken: "at-1", refreshToken: "rt-1", expiresIn: 3600 },
            }),
          };
        }
        if (input.url.includes("/v2/plugin/login/account")) {
          accountPolls += 1;
          if (accountPolls === 1) {
            return { status: 200, headers: {}, bodyText: JSON.stringify({ code: 12151, message: "not ready" }) };
          }
          return {
            status: 200,
            headers: {},
            bodyText: JSON.stringify({ code: 0, data: { nickname: "Tester" } }),
          };
        }
        if (input.url.includes("/v2/plugin/auth/token/refresh")) {
          assert.equal(input.headers["X-Refresh-Token"], "rt-1");
          return {
            status: 200,
            headers: {},
            bodyText: JSON.stringify({ code: 0, data: { accessToken: "at-2" } }),
          };
        }
        throw new Error(`unexpected url ${input.url}`);
      },
    },
    providers: {
      oauth: {
        notify: async (loginId, event) => {
          events.push({ loginId, event });
        },
      },
    },
  };

  const credential = await mod.onProviderOAuth(
    { operation: "login", providerId: "codebuddy", loginId: "login-1" },
    { signal: new AbortController().signal },
  );
  assert.equal(credential.accessToken, "at-1");
  assert.equal(credential.refreshToken, "rt-1");
  assert.equal(credential.accountLabel, "Tester");
  assert.equal(credential.headers["X-Product-Code"], "codebuddy");
  assert.ok(credential.expiresAt > Date.now() + 3_500_000);
  assert.ok(events.some((entry) => entry.event.kind === "authUrl" && entry.event.url.includes("state=st-1")));
  assert.equal(calls[0].url, "https://copilot.tencent.com/v2/plugin/auth/state?platform=ide");
  assert.equal(calls[0].method, "POST");
  // 网关要求登录鉴权路由走顶层导航；Electron net.fetch 默认发 no-cors 会被 400。
  assert.equal(calls[0].headers["Sec-Fetch-Mode"], "navigate");
  assert.equal(calls[0].headers["Sec-Fetch-Dest"], "document");
  assert.equal(calls[0].headers["User-Agent"], "CodeBuddyIDE/1.106.1");

  const refreshed = await mod.onProviderOAuth(
    {
      operation: "refresh",
      providerId: "codebuddy",
      credential: { accessToken: "at-1", refreshToken: "rt-1", accountLabel: "Tester" },
    },
    { signal: new AbortController().signal },
  );
  assert.equal(refreshed.accessToken, "at-2");
  assert.equal(refreshed.refreshToken, "rt-1");
  assert.equal(refreshed.accountLabel, "Tester");
  assert.ok(refreshed.expiresAt > Date.now() + 70 * 3600 * 1000);
});

test("bundled CodeBuddy and provider usage manifests validate", async () => {
  const { validateManifest } = await import("@pi-desktop/plugin-sdk");
  const codebuddy = JSON.parse(
    readFileSync(join(desktopRoot, "resources/plugins/pi.codebuddy/manifest.json"), "utf8"),
  );
  const validated = validateManifest(codebuddy);
  assert.equal(validated.ok, true, validated.error);
  assert.deepEqual([...codebuddy.permissions].sort(), ["net.fetch", "provider.oauth", "provider.register"]);
  assert.deepEqual(codebuddy.net.domains, ["copilot.tencent.com"]);
  const provider = codebuddy.contributes.providers[0];
  assert.equal(provider.authKind, "oauth");
  assert.equal(provider.vendorKey, "codebuddy");
  assert.equal(provider.baseUrl, "https://copilot.tencent.com/v2");
  assert.equal(provider.models[0].id, "glm-5.3-flash");

  const usage = JSON.parse(
    readFileSync(join(desktopRoot, "resources/plugins/pi.provider-usage/manifest.json"), "utf8"),
  );
  const usageValidated = validateManifest(usage);
  assert.equal(usageValidated.ok, true, usageValidated.error);
  assert.ok(usage.contributes.providerBalance.some((entry) => entry.id === "deepseek"));
  assert.ok(usage.contributes.providerBalance.some((entry) => entry.id === "codebuddy"));
  assert.ok(usage.net.domains.includes("copilot.tencent.com"));
});

test("provider balance label renders amount, level and hides when absent", async (t) => {
  const ssr = await slotSsr(t);
  const { ProviderBalance } = await ssr.load("/src/features/chat/composer/ProviderBalance.tsx");
  const render = (balance) =>
    ssr.render(createElement(ProviderBalance, { balance }), { sessionId: null });
  const normal = render({ balance: 12.34, currency: "¥" });
  assert.match(normal, /data-level="normal"/);
  assert.match(normal, />¥12\.3</);
  assert.match(render({ balance: 5, currency: "¥" }), /data-level="low"/);
  assert.match(render({ balance: 0.5, currency: "¥" }), /data-level="critical"/);
  assert.match(render({ balance: -1.2, currency: "¥" }), /data-level="negative"/);
  assert.equal(render(null), "");

  const { providerIcon } = await ssr.load("/src/components/settings/ServiceMonogram.tsx");
  assert.ok(providerIcon("codebuddy"));
  assert.ok(providerIcon("deepseek"));
  assert.equal(providerIcon("unknown-vendor"), null);
});

test("providersBalance handler resolves OAuth tokens, API keys and balance results", async () => {
  const ts = await import("typescript");
  const fs = await import("node:fs");
  const { IPC } = await import("../../../packages/shared/src/protocol.ts");
  const file = new URL("../electron/main/ipc/provider-ipc.ts", import.meta.url);
  const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
    fileName: file.pathname,
  });
  const module = { exports: {} };
  new Function("require", "exports", "module", outputText)(
    (id) => {
      const imports = {
        "@pi-desktop/shared": {
          IPC,
          ErrorCodes: {},
          inferEndpointProfile: () => undefined,
          normalizeApiStyle: (value) => value ?? "chat_completions",
        },
        "../oauth": { OAUTH_AUTH_KIND: "oauth" },
        "../model-discovery": {
          probeProviderEndpoint: async () => {
            throw new Error("unexpected network probe");
          },
        },
        "../provider-endpoint-probe": {
          probeDiscoveryCandidates: async () => {
            throw new Error("unexpected network probe");
          },
        },
        "@pi-desktop/agent-runtime": {},
        "../models-dev-catalog": {},
        "../host-process": {},
        "../logger": { app: () => {} },
        "./types": {},
      };
      assert.ok(Object.hasOwn(imports, id), `unexpected IPC import: ${id}`);
      return imports[id];
    },
    module.exports,
    module,
  );
  const handlers = new Map();
  const queries = [];
  module.exports.registerProviderIpc({
    registrar: { handle: (channel, handler) => handlers.set(channel, handler) },
    getHost: () => ({
      call: async (method, params) => {
        if (method === "providers.getSecret") {
          return { value: params.id === "row-key" ? "sk-secret" : undefined };
        }
        throw new Error(`unexpected host call ${method}`);
      },
    }),
    modelsDevCatalog: {},
    vendorOAuth: {
      resolveAuth: async (id) => {
        assert.equal(id, "row-oauth");
        return { apiKey: "access-token" };
      },
    },
    logger: { app: () => {} },
    enrichProvider: (provider) => provider,
    listRuntimeProviders: async () => [
      {
        id: "row-key",
        name: "DeepSeek",
        vendorKey: "deepseek",
        baseUrl: "https://api.deepseek.com",
        authKind: "api_key",
      },
      {
        id: "row-oauth",
        name: "CodeBuddy",
        vendorKey: "codebuddy",
        baseUrl: "https://copilot.tencent.com/v2",
        authKind: "oauth",
      },
    ],
    enrichProviderList: async (result) => result,
    bindingForModel: () => undefined,
    queryProviderUsage: async () => null,
    queryProviderBalance: async (query) => {
      queries.push(query);
      if (query.providerId === "row-key") {
        return {
          pluginId: "pi.provider-usage",
          contributionId: "deepseek",
          balance: { balance: 12.5, currency: "¥" },
        };
      }
      if (query.providerId === "row-oauth") {
        return {
          pluginId: "pi.provider-usage",
          contributionId: "codebuddy",
          balance: { hide: true, tooltip: "登录凭据失效" },
        };
      }
      return null;
    },
  });
  const balance = handlers.get(IPC.invoke.providersBalance);
  assert.ok(balance, "providersBalance channel is registered");

  const apiKeyResult = await balance({ providerId: "row-key" });
  assert.equal(apiKeyResult.ok, true);
  assert.deepEqual(apiKeyResult.balance, { balance: 12.5, currency: "¥" });
  assert.equal(queries[0].apiKey, "sk-secret");

  const oauthResult = await balance({ providerId: "row-oauth" });
  assert.equal(oauthResult.ok, true);
  assert.equal(oauthResult.hide, true);
  assert.equal(oauthResult.tooltip, "登录凭据失效");
  assert.equal(queries[1].apiKey, "access-token");

  const missing = await balance({ providerId: "nope" });
  assert.equal(missing.ok, false);
  assert.equal(missing.error, "provider-not-found");
});

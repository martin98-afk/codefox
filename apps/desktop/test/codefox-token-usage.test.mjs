import assert from "node:assert/strict";
import test from "node:test";
import { fork } from "node:child_process";
import { createElement } from "react";
import { mkdtempSync, readFileSync } from "node:fs";
import { register } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateManifest } from "@pi-desktop/plugin-sdk";
import { slotMounts, slotSsr } from "./helpers/slot-ssr.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const pluginDir = join(here, "../resources/plugins/pi.token-usage");
const hostProcessEntry = join(here, "../electron/main/plugin-host-process.mjs");
const DAY_MS = 24 * 60 * 60 * 1000;

// Per-plugin data lands in a throwaway directory, never the developer's own.
process.env.PI_DESKTOP_DATA_DIR = mkdtempSync(join(tmpdir(), "pi-token-usage-data-"));
register(pathToFileURL(join(here, "helpers/ts-import-hooks.mjs")));
const { PluginRuntime } = await import("../electron/main/plugin-runtime.ts");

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

function localDayKey(ms) {
  const date = new Date(ms);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

test("token usage manifest is a valid built-in welcome tab provider", () => {
  const manifest = JSON.parse(readFileSync(join(pluginDir, "manifest.json"), "utf8"));
  const validated = validateManifest(manifest);
  assert.equal(validated.ok, true, validated.error);
  assert.equal(manifest.id, "pi.token-usage");
  assert.equal(manifest.enabledByDefault, true);
  assert.equal(manifest.renderer, "renderer.js");
  assert.deepEqual(manifest.rendererActions, ["plugin.call"]);
  assert.deepEqual(manifest.rendererCallMethods, ["tokenUsage.state", "tokenUsage.refresh"]);
  assert.ok(manifest.permissions.includes("renderer.extension"));
  assert.ok(manifest.permissions.includes("usage.read"));
});

test("token usage plugin aggregates completed turns into sparse daily rows", async (t) => {
  // A distinct query gives this test its own module state (cache, loading).
  const mod = await import(`${pathToFileURL(join(pluginDir, "main.js")).href}?case=aggregate`);
  const now = Date.now();
  const today = localDayKey(now);
  const earlier = localDayKey(now - 40 * DAY_MS);
  const calls = [];
  const pages = [
    {
      turns: [
        {
          turnId: "t1",
          sessionId: "s1",
          sessionTitle: "Alpha",
          modelId: "model-a",
          endedAt: now - 1000,
          inputTokens: 100,
          outputTokens: 20,
          cacheReadTokens: 30,
          cacheWriteTokens: 5,
          reasoningTokens: 2,
        },
        {
          turnId: "t2",
          sessionId: "s2",
          sessionTitle: "Beta",
          modelId: "model-b",
          endedAt: now - 500,
          inputTokens: 50,
          outputTokens: 10,
          cacheReadTokens: 2,
        },
      ],
      nextCursor: "cursor-1",
    },
    {
      turns: [
        {
          turnId: "t3",
          sessionId: "s1",
          sessionTitle: "Alpha",
          modelId: "model-a",
          endedAt: now - 40 * DAY_MS,
          inputTokens: 7,
          outputTokens: 3,
        },
      ],
      nextCursor: null,
    },
  ];
  const originalPi = globalThis.pi;
  t.after(() => {
    globalThis.pi = originalPi;
  });
  globalThis.pi = {
    usage: {
      listTurns: async (input) => {
        calls.push(input);
        return input.cursor === "cursor-1" ? pages[1] : pages[0];
      },
    },
  };

  const first = await mod.onRendererCall("tokenUsage.state");
  assert.deepEqual(first, { status: "loading" });

  let ready = null;
  for (let attempt = 0; attempt < 100 && !ready; attempt++) {
    const snapshot = await mod.onRendererCall("tokenUsage.state");
    if (snapshot.status !== "loading") ready = snapshot;
    else await new Promise((resolve) => setTimeout(resolve, 5));
  }
  assert.equal(ready?.status, "ready");
  const data = ready.data;
  assert.equal(data.sessions, 2);
  const byDay = new Map(data.daily.map((row) => [row[0], row.slice(1)]));
  assert.deepEqual(byDay.get(today), [150, 30, 2]);
  assert.deepEqual(byDay.get(earlier), [7, 3, 1]);
  assert.equal(data.daily.length, 2, "rows stay sparse: only days with activity");
  assert.deepEqual(data.models, [
    ["model-a", 100, 20, 1],
    ["model-b", 50, 10, 1],
  ]);
  assert.deepEqual(data.sessionTop, [
    ["s1", "Alpha", 120],
    ["s2", "Beta", 60],
  ]);
  assert.equal(data.hours.length, 24);
  assert.equal(data.hours.reduce((sum, value) => sum + value, 0), 180);
  assert.deepEqual(data.cache, { read: 32, write: 5, reasoning: 2 });

  assert.equal(calls.length, 2, "the second page is fetched through its cursor");
  assert.equal(calls[1].cursor, "cursor-1");
  assert.equal(calls[0].limit, 500);
  const span = calls[0].toMs - calls[0].fromMs;
  assert.ok(span <= 365 * DAY_MS && span >= 363 * DAY_MS, `unexpected window ${span}`);

  // Refresh drops the cache and collects again.
  const refreshed = await mod.onRendererCall("tokenUsage.refresh");
  assert.deepEqual(refreshed, { status: "loading" });
  let again = null;
  for (let attempt = 0; attempt < 100 && !again; attempt++) {
    const snapshot = await mod.onRendererCall("tokenUsage.state");
    if (snapshot.status !== "loading") again = snapshot;
    else await new Promise((resolve) => setTimeout(resolve, 5));
  }
  assert.equal(again?.status, "ready");
  assert.ok(calls.length >= 4);
});

test("token usage plugin surfaces collection failures and recovers on refresh", async (t) => {
  const mod = await import(`${pathToFileURL(join(pluginDir, "main.js")).href}?case=failure`);
  const originalPi = globalThis.pi;
  t.after(() => {
    globalThis.pi = originalPi;
  });
  let fail = true;
  globalThis.pi = {
    usage: {
      listTurns: async () => {
        if (fail) throw new Error("usage ledger unavailable");
        return { turns: [], nextCursor: null };
      },
    },
  };
  await mod.onRendererCall("tokenUsage.state");
  let snapshot = { status: "loading" };
  for (let attempt = 0; attempt < 100 && snapshot.status === "loading"; attempt++) {
    snapshot = await mod.onRendererCall("tokenUsage.state");
    if (snapshot.status === "loading") await new Promise((resolve) => setTimeout(resolve, 5));
  }
  assert.deepEqual(snapshot, { status: "error", message: "usage ledger unavailable" });

  fail = false;
  await mod.onRendererCall("tokenUsage.refresh");
  snapshot = { status: "loading" };
  for (let attempt = 0; attempt < 100 && snapshot.status === "loading"; attempt++) {
    snapshot = await mod.onRendererCall("tokenUsage.state");
    if (snapshot.status === "loading") await new Promise((resolve) => setTimeout(resolve, 5));
  }
  assert.equal(snapshot.status, "ready");
  assert.deepEqual(snapshot.data.daily, []);
  assert.equal(snapshot.data.sessions, 0);
});

test("token usage renderer registers a welcome tab and draws its first frame", async (t) => {
  const ssr = await slotSsr(t);
  const renderer = await ssr.load("/resources/plugins/pi.token-usage/renderer.js");
  const injected = [];
  let registered = null;
  renderer.onLoad({
    plugin: { id: "pi.token-usage", version: "1.0.0" },
    ui: {
      injectStyle: (css) => {
        injected.push(css);
        return () => {};
      },
    },
    slots: {
      register: (registration) => {
        registered = registration;
        return ssr.register("pi.token-usage", registration);
      },
    },
  });
  assert.equal(registered?.slot, "welcomeTab");
  assert.deepEqual(registered.title, { en: "Usage", "zh-CN": "用量" });
  assert.equal(registered.order, 0);
  assert.match(injected.join("\n"), /\.tu-wrap\s*\{/);

  const {
    CONVERSATION_WELCOME_TAB,
    WelcomeTabPanel,
    WelcomeTabStrip,
  } = await ssr.load("/src/components/WelcomeTabs.tsx");
  const entries = ssr.registry.entriesFor("welcomeTab");
  assert.equal(entries.length, 1);
  assert.deepEqual(entries[0].title, { en: "Usage", "zh-CN": "用量" });

  const strip = ssr.render(
    createElement(WelcomeTabStrip, {
      entries,
      activeId: CONVERSATION_WELCOME_TAB,
      onSelect: () => {},
    }),
    { sessionId: null },
  );
  assert.match(strip, /role="tablist"/);
  assert.match(strip, />Conversation<\/button>/);
  assert.match(strip, />Usage<\/button>/);
  assert.match(strip, /aria-selected="true"[^>]*>Conversation<\/button>/);

  const panel = ssr.render(createElement(WelcomeTabPanel, { entry: entries[0] }), {
    sessionId: null,
  });
  assert.match(panel, /role="tabpanel"/);
  assert.deepEqual(slotMounts(panel), [["pi.token-usage", "welcomeTab"]]);
  assert.match(panel, /Counting token usage/);
  assert.match(panel, /Refresh/);
});

test("token usage dashboard computes the 30-day totals and the year heatmap", async (t) => {
  const ssr = await slotSsr(t);
  const renderer = await ssr.load("/resources/plugins/pi.token-usage/renderer.js");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const key = (offset) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    return localDayKey(date.getTime());
  };
  const view = renderer.buildView(
    [
      [key(0), 100, 20, 2],
      [key(1), 50, 10, 1],
      [key(29), 7, 3, 1],
      [key(30), 999, 999, 9],
      [key(200), 1000, 500, 4],
    ],
    3,
  );
  assert.deepEqual(view.summary, { input: 157, output: 33, total: 190, requests: 4, activeDays: 3 });
  assert.equal(view.sessions, 3);
  assert.ok(view.weeks.length >= 52 && view.weeks.length <= 54, `weeks ${view.weeks.length}`);
  const cells = view.weeks.flat();
  assert.equal(cells.filter((cell) => cell.inRange).length, 365);
  const older = cells.find((cell) => cell.key === key(200));
  assert.equal(older?.total, 1500);
  assert.equal(older?.requests, 4);
  assert.ok(view.thresholds.length > 0 && view.thresholds.length <= 4);
  assert.ok(view.monthLabels.length >= 12);

  const charts = renderer.buildView(
    [
      [key(0), 100, 20, 2],
      [key(1), 50, 10, 1],
      [key(29), 7, 3, 1],
      [key(30), 999, 999, 9],
    ],
    3,
    {
      models: [
        ["model-a", 100, 20, 2],
        ["model-b", 50, 10, 1],
        ["model-c", 6, 4, 1],
        ["model-d", 2, 2, 1],
        ["model-e", 1, 1, 1],
      ],
      sessionTop: [
        ["s1", "Alpha", 120],
        ["s2", "Beta", 60],
        ["s3", "", 7],
      ],
      hours: Array.from({ length: 24 }, (_, hour) => hour),
      cache: { read: 30, write: 3, reasoning: 2 },
    },
  );
  assert.equal(charts.trend.length, 30);
  assert.equal(charts.trend[0].total, 10);
  assert.equal(charts.trend[28].total, 60);
  assert.equal(charts.trend[29].total, 120);
  assert.deepEqual(
    charts.models.map((model) => [model.name, model.total, model.other]),
    [
      ["model-a", 120, false],
      ["model-b", 60, false],
      ["model-c", 10, false],
      ["", 6, true],
    ],
  );
  assert.deepEqual(
    charts.topSessions.map((session) => [session.title, session.total]),
    [
      ["Alpha", 120],
      ["Beta", 60],
      ["", 7],
    ],
  );
  assert.equal(charts.hours.length, 24);
  assert.equal(charts.hours[23], 23);
  assert.equal(charts.cache.read, 30);
  assert.ok(Math.abs(charts.cache.rate - 30 / 187) < 1e-9);
});

test("token usage dashboard drops extra rows when the viewport is short", async (t) => {
  const ssr = await slotSsr(t);
  const renderer = await ssr.load("/resources/plugins/pi.token-usage/renderer.js");
  assert.equal(typeof renderer.pickDashboardTier, "function");
  assert.equal(renderer.pickDashboardTier(null), "core");
  assert.equal(renderer.pickDashboardTier(329), "minimal");
  assert.equal(renderer.pickDashboardTier(330), "core");
  assert.equal(renderer.pickDashboardTier(489), "core");
  assert.equal(renderer.pickDashboardTier(490), "medium");
  assert.equal(renderer.pickDashboardTier(679), "medium");
  assert.equal(renderer.pickDashboardTier(680), "full");
  assert.equal(renderer.pickDashboardTier(1200), "full");
});

test("bundled token usage plugin loads in the real plugin runtime and answers renderer calls", async (t) => {
  const now = Date.now();
  const queries = [];
  const runtime = new PluginRuntime({
    hostEntry: hostProcessEntry,
    spawnProcess: forkPluginProcess,
    getWorkspacePath: () => null,
    audit: () => {},
    usage: {
      listTurns: async (pluginId, input) => {
        queries.push([pluginId, input]);
        return {
          turns: [
            { turnId: "t1", sessionId: "s1", endedAt: now - 1000, inputTokens: 100, outputTokens: 20 },
            { turnId: "t2", sessionId: "s2", endedAt: now - 500, inputTokens: 50, outputTokens: 10 },
          ],
          nextCursor: null,
        };
      },
    },
  });
  t.after(async () => {
    for (const loaded of runtime.listLoaded()) await runtime.unload(loaded.manifest.id);
  });
  await runtime.loadFromPath(pluginDir, ["renderer.extension", "usage.read"]);

  const descriptor = runtime.rendererDescriptor("pi.token-usage");
  assert.ok(descriptor);
  assert.equal(descriptor.entry, "renderer.js");
  assert.deepEqual(descriptor.actions, ["plugin.call"]);
  assert.deepEqual(descriptor.callMethods, ["tokenUsage.state", "tokenUsage.refresh"]);

  const first = await runtime.callRenderer("pi.token-usage", "tokenUsage.state", {});
  assert.deepEqual(first, { status: "loading" });
  let ready = null;
  for (let attempt = 0; attempt < 150 && !ready; attempt++) {
    const snapshot = await runtime.callRenderer("pi.token-usage", "tokenUsage.state", {});
    if (snapshot.status !== "loading") ready = snapshot;
    else await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.equal(ready?.status, "ready");
  assert.equal(ready.data.sessions, 2);
  const today = localDayKey(now);
  assert.deepEqual(ready.data.daily.find((row) => row[0] === today)?.slice(1), [150, 30, 2]);
  assert.equal(queries[0][0], "pi.token-usage");
  assert.equal(queries[0][1].limit, 500);
  assert.equal(queries[0][1].sessionId, undefined);
  await assert.rejects(
    runtime.callRenderer("pi.token-usage", "tokenUsage.nope", {}),
    (error) => error.code === "PLUGIN_CALL_NO_HANDLER",
  );
});

#!/usr/bin/env node
/**
 * US-UI-11 Electron user path (ADR 0352): an ordinary New Task is an
 * unpersisted home draft.
 *
 *   1) New Task opens the empty home without creating or reusing a durable
 *      session, and without a new sidebar row.
 *   2) A half-typed home draft survives visiting an existing conversation and
 *      is restored by the next New Task, still with no durable empty row.
 *   3) Switching projects while composing keeps the one `__home__` draft and
 *      never creates or moves a session row.
 *   4) Sending from the draft materializes exactly one session in the project
 *      selected last.
 *
 * Real app, real host-core, real sidecar, local deterministic provider, driven
 * over CDP like scripts/e2e-background-continuation-ui.mjs.
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdirSync, mkdtempSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { resolveElectronBinary, desktopPaths } from "./e2e/boot.mjs";
import { Host, resolveHostBinary } from "./e2e/host.mjs";
import { waitFor } from "./e2e/wait.mjs";

const DRAFT_TEXT = "Half typed New Task draft.";
const ANSWER_TEXT = "Answer for the materialized New Task.";
const root = mkdtempSync(join(tmpdir(), "pi-us-ui-11-"));
const dataDir = join(root, "data");
const profile = join(root, "profile");
const alphaDir = join(root, "alpha");
const betaDir = join(root, "beta");
for (const dir of [dataDir, alphaDir, betaDir]) mkdirSync(dir);

const requests = [];
const provider = createServer(async (req, res) => {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  let body = {};
  try {
    body = JSON.parse(raw);
  } catch {}
  const index = requests.length;
  requests.push({ index, body });
  res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache" });
  const text = ANSWER_TEXT;
  res.write(
    `data: ${JSON.stringify({
      id: `fixture-${index}`,
      object: "chat.completion.chunk",
      created: 1,
      model: body.model ?? "fixture",
      choices: [{ index: 0, delta: { role: "assistant", content: text }, finish_reason: null }],
    })}\n\n`,
  );
  res.write(
    `data: ${JSON.stringify({
      id: `fixture-${index}`,
      object: "chat.completion.chunk",
      created: 1,
      model: body.model ?? "fixture",
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
    })}\n\n`,
  );
  res.end("data: [DONE]\n\n");
  console.log(`provider served request ${index}`);
});

const evidence = {};
const record = (name, value) => {
  evidence[name] = value;
  console.log(`EVIDENCE ${name} ${JSON.stringify(value)}`);
};

// ---- seed the host before the app starts (its own host process takes over) ----
const host = new Host(resolveHostBinary(), dataDir);
let sessionA;
let alphaProject;
let betaProject;
try {
  await host.start();
  await host.call("settings.set", { language: "en" });
  await new Promise((resolve) => provider.listen(0, "127.0.0.1", resolve));
  const { provider: seeded } = await host.call("providers.create", {
    name: "US-UI-11 local acceptance",
    vendorKey: "custom",
    type: "openai_compatible",
    protocol: "openai_compatible",
    baseUrl: `http://127.0.0.1:${provider.address().port}/v1`,
    authKind: "api_key_and_base_url",
    defaultModelId: "fixture",
    secretValue: "local-fixture",
    apiStyle: "chat_completions",
  });
  ({ project: alphaProject } = await host.call("projects.create", { path: alphaDir }));
  ({ project: betaProject } = await host.call("projects.create", { path: betaDir }));
  const { session } = await host.call("session.create", {
    title: "Session A",
    mode: "agent",
    providerId: seeded.id,
    modelId: "fixture",
    projectPath: alphaProject.path,
  });
  sessionA = session;
  await host.call("session.configure", {
    id: sessionA.id,
    mode: "agent",
    permissionMode: "auto",
    thinkingLevel: "off",
  });
  const stamp = new Date().toISOString();
  await host.call("session.appendMessage", {
    sessionId: sessionA.id,
    message: { id: "seed-user-1", role: "user", content: "Earlier question in A.", createdAt: stamp },
  });
  await host.call("session.appendMessage", {
    sessionId: sessionA.id,
    message: { id: "seed-assistant-1", role: "assistant", content: "Earlier answer in A.", createdAt: stamp },
  });
  record("seeded", {
    sessionA: sessionA.id,
    alphaPath: alphaProject.path,
    betaPath: betaProject.path,
  });
} catch (error) {
  await new Promise((resolve) => provider.close(resolve));
  await host.stop();
  throw error;
} finally {
  await host.stop();
}

// ---- launch the real app ----
const { appDir } = desktopPaths();
const { electronBinary } = resolveElectronBinary();
async function freePort() {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  await new Promise((resolve) => server.close(resolve));
  return port;
}
const port = await freePort();
const userDataDir = `${profile}-1`;
mkdirSync(userDataDir);
const env = {
  ...process.env,
  PI_DESKTOP_DATA_DIR: dataDir,
  PI_DESKTOP_START_MAXIMIZED: "0",
  ELECTRON_RENDERER_URL: "",
};
delete env.ELECTRON_RUN_AS_NODE;
const child = spawn(
  electronBinary,
  [`--remote-debugging-port=${port}`, `--user-data-dir=${userDataDir}`, "."],
  { cwd: appDir, env, stdio: ["ignore", "pipe", "pipe"] },
);
let output = "";
child.stdout.on("data", (chunk) => {
  output = (output + chunk).slice(-4000);
});
child.stderr.on("data", (chunk) => {
  output = (output + chunk).slice(-4000);
});

let ws;
try {
  let target;
  await waitFor(
    async () => {
      if (child.exitCode !== null) throw new Error(output);
      try {
        target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(
          (entry) =>
            entry.type === "page" &&
            entry.url.includes("index.html") &&
            !entry.url.includes("plugin-launcher"),
        );
        return !!target;
      } catch {
        return false;
      }
    },
    45_000,
    "desktop CDP target",
  );
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await once(ws, "open");
  let sequence = 0;
  const pending = new Map();
  ws.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const entry = pending.get(message.id);
    if (!entry) return;
    pending.delete(message.id);
    clearTimeout(entry.timer);
    if (message.error) entry.reject(new Error(JSON.stringify(message.error)));
    else entry.resolve(message.result);
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`CDP ${method} timed out`));
      }, 20_000);
      timer.unref();
      pending.set(id, { resolve, reject, timer });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.exception?.description ?? "evaluate failed");
    }
    return result.result.value;
  };
  await send("Page.enable");
  await waitFor(
    () =>
      evaluate(`!!document.querySelector('[data-composer-dock]') && !document.querySelector('.startup-splash')`),
    45_000,
    "app shell",
  );

  const rows = () =>
    evaluate(`Array.from(document.querySelectorAll('[data-sidebar-session-row]')).map((el) => ({
      id: el.getAttribute('data-sidebar-session-row'),
      active: el.classList.contains('active'),
      title: (el.querySelector('.thread-item-title') || {}).textContent || '',
    }))`);
  // A project conversation is listed both under Recent and its project group;
  // the sidebar keeps one row per list, so count distinct ids for assertions.
  const rowIds = async () => [...new Set((await rows()).map((row) => row.id))];
  const clickNewTask = () =>
    evaluate(`(() => {
      const button = document.querySelector('[data-action="new-standalone-session"]');
      if (!button) return false;
      button.click();
      return true;
    })()`);
  const clickRow = (id) =>
    evaluate(`(() => {
      const row = document.querySelector('[data-sidebar-session-row="${id}"]');
      if (!row) return false;
      (row.querySelector('.thread-item-main') || row).click();
      return true;
    })()`);
  const homeState = () =>
    evaluate(`(() => {
      const home = document.querySelector('[data-testid="home-empty"]');
      const switcher = document.querySelector('[data-testid="home-project-switcher"]');
      return {
        empty: !!home,
        kind: home ? home.getAttribute('data-home-session-kind') : null,
        switcher: switcher ? (switcher.textContent || '').trim() : null,
      };
    })()`);
  const composerText = () =>
    evaluate(`(() => {
      const dock = document.querySelector('[data-composer-dock]');
      if (!dock) return null;
      const input = dock.querySelector('.composer-input[role="textbox"]')
        || dock.querySelector('[contenteditable="true"]')
        || dock.querySelector('textarea');
      if (!input) return null;
      return input.tagName === 'TEXTAREA' ? input.value : (input.textContent || '');
    })()`);
  const fillComposer = (text) =>
    evaluate(`(() => {
      const dock = document.querySelector('[data-composer-dock]');
      if (!dock) return 'no-dock';
      const input = dock.querySelector('.composer-input[role="textbox"]')
        || dock.querySelector('[contenteditable="true"]')
        || dock.querySelector('textarea');
      if (!input) return 'no-input';
      input.focus();
      if (input.tagName === 'TEXTAREA') {
        const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
        setter.call(input, ${JSON.stringify(text)});
      } else {
        input.textContent = ${JSON.stringify(text)};
      }
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return 'filled';
    })()`);
  const submitComposer = () =>
    evaluate(`(() => {
      const dock = document.querySelector('[data-composer-dock]');
      if (!dock) return 'no-dock';
      const input = dock.querySelector('.composer-input[role="textbox"]')
        || dock.querySelector('[contenteditable="true"]')
        || dock.querySelector('textarea');
      if (!input) return 'no-input';
      input.focus();
      input.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Enter', code: 'Enter', keyCode: 13, which: 13,
        altKey: true, bubbles: true, cancelable: true,
      }));
      return 'sent';
    })()`);
  const openHomeSwitcher = () =>
    evaluate(`(() => {
      const trigger = document.querySelector('[data-testid="home-project-switcher"]');
      if (!trigger) return false;
      trigger.click();
      return true;
    })()`);
  const switcherItems = () =>
    evaluate(`Array.from(document.querySelectorAll('[data-switcher-index]')).map((el) => (el.textContent || '').trim())`);
  const clickSwitcherItem = (needle) =>
    evaluate(`(() => {
      const item = Array.from(document.querySelectorAll('[data-switcher-index]'))
        .find((el) => (el.textContent || '').includes(${JSON.stringify(needle)}));
      if (!item) return false;
      item.click();
      return true;
    })()`);

  // Ground truth from the app's own session-list IPC.
  const sessionList = () => evaluate(`window.piDesktop.invoke('pi-desktop/session/list')`);
  const listedSessions = async () => {
    const list = await sessionList();
    return list?.data?.sessions ?? list?.sessions ?? [];
  };
  const selectionSettled = () =>
    evaluate(`!document.querySelector('.chat-surface.session-switching')`);
  const readDurable = async () =>
    (await listedSessions()).map((session) => ({
      id: session.id,
      projectPath: session.projectPath ?? null,
      messageCount: session.messageCount ?? null,
    }));

  const baselineRows = await rows();
  const baselineRowCount = baselineRows.length;
  record("initial", { rows: baselineRows, sessions: await readDurable() });
  assert.deepEqual(await rowIds(), [sessionA.id], "one seeded conversation is listed");
  assert.equal((await listedSessions()).length, 1);

  // 1) New Task opens the empty home without a durable slot or sidebar row.
  assert.equal(await clickNewTask(), true, "New Task must be clickable");
  await waitFor(async () => (await homeState()).empty, 15_000, "empty home draft");
  await selectionSettled();
  const afterNewTaskRows = await rows();
  const afterNewTaskSessions = await readDurable();
  record("new-task-draft", {
    rows: afterNewTaskRows,
    sessions: afterNewTaskSessions,
    home: await homeState(),
  });
  assert.equal(afterNewTaskRows.length, baselineRowCount, "New Task must not add a sidebar row");
  assert.deepEqual(await rowIds(), [sessionA.id], "New Task lists only the seeded conversation");
  assert.equal(afterNewTaskRows.some((row) => row.active), false, "no session row is active");
  assert.equal(afterNewTaskSessions.length, 1, "New Task must not persist an empty session");
  assert.deepEqual(afterNewTaskSessions[0], {
    id: sessionA.id,
    projectPath: alphaProject.path,
    messageCount: 2,
  });

  // 2) A half-typed draft stays an unpersisted home draft; visiting an existing
  // conversation and clicking New Task restores it (ADR 0352).
  assert.equal(await fillComposer(DRAFT_TEXT), "filled");
  await waitFor(async () => (await composerText()) === DRAFT_TEXT, 10_000, "draft text in composer");
  assert.equal(await clickRow(sessionA.id), true, "session A row must be clickable");
  await waitFor(
    () => evaluate(`!document.querySelector('.chat-surface.session-switching') && document.body.innerText.includes('Earlier answer in A.')`),
    45_000,
    "A transcript on screen",
  );
  assert.equal(await clickNewTask(), true, "New Task must be clickable");
  await waitFor(async () => (await homeState()).empty, 15_000, "restored empty home draft");
  await waitFor(async () => (await composerText()) === DRAFT_TEXT, 15_000, "restored home draft text");
  const restoredRows = await rows();
  const restoredSessions = await readDurable();
  record("restored-draft", {
    rows: restoredRows,
    sessions: restoredSessions,
    home: await homeState(),
  });
  assert.equal(restoredRows.length, baselineRowCount, "restoring the draft must not add a sidebar row");
  assert.deepEqual(await rowIds(), [sessionA.id], "restoring the draft lists only the seeded conversation");
  assert.equal(restoredSessions.length, 1, "restoring the draft must not persist a session");

  // 3) Switching projects keeps the same home draft and never creates or moves
  // a session row.
  const switchViaSidebarProject = (name) =>
    evaluate(`(() => {
      const group = Array.from(document.querySelectorAll('[data-sidebar-project-group]'))
        .find((el) => (el.textContent || '').includes(${JSON.stringify(name)}));
      const button = group && group.querySelector('.project-toggle');
      if (!button) return false;
      button.click();
      return true;
    })()`);
  const assertDraftKept = async (label) => {
    await selectionSettled();
    await waitFor(async () => (await composerText()) === DRAFT_TEXT, 15_000, `draft survives ${label}`);
    assert.deepEqual(await rowIds(), [sessionA.id], `switching with ${label} must not add a sidebar row`);
    assert.deepEqual(await readDurable(), [{
      id: sessionA.id,
      projectPath: alphaProject.path,
      messageCount: 2,
    }], `switching with ${label} must not create or move a session`);
  };
  const switchWithSwitcher = async (needle, expectedSwitcher) => {
    assert.equal(await openHomeSwitcher(), true, "home project switcher must open");
    await waitFor(async () => (await switcherItems()).length > 1, 10_000, "home project switcher items");
    const items = await switcherItems();
    assert.equal(await clickSwitcherItem(needle), true, `switcher must offer ${needle}: ${JSON.stringify(items)}`);
    if (expectedSwitcher) {
      await waitFor(async () => {
        const state = await homeState();
        return state.empty && state.switcher && state.switcher.includes(expectedSwitcher);
      }, 15_000, `active project ${expectedSwitcher}`);
    }
    await assertDraftKept(`switcher -> ${needle}`);
  };

  // The sidebar project row switches from the temporary draft to alpha
  // without leaving the home draft.
  assert.equal(await switchViaSidebarProject(alphaProject.name), true, "sidebar project row must be clickable");
  await waitFor(async () => (await homeState()).switcher?.includes(alphaProject.name), 15_000, "alpha project active on home");
  await assertDraftKept("sidebar project row -> alpha");

  // The empty-home switcher moves the draft to beta.
  await switchWithSwitcher(betaProject.name, betaProject.name);

  // The empty-home switcher's Temporary entry clears the project while keeping
  // the same home draft.
  await switchWithSwitcher("Temporary", null);
  await waitFor(async () => (await homeState()).switcher === null, 15_000, "temporary home draft");
  await assertDraftKept("switcher -> Temporary");

  // Back to beta through the sidebar project row: beta is selected last.
  assert.equal(await switchViaSidebarProject(betaProject.name), true, "sidebar beta row must be clickable");
  await waitFor(async () => (await homeState()).switcher?.includes(betaProject.name), 15_000, "beta project active on home");
  await assertDraftKept("sidebar project row -> beta");
  record("project-switches", { rows: await rows(), sessions: await readDurable(), home: await homeState() });

  // 4) Sending from the draft materializes exactly one session in the project
  // selected last.
  assert.equal(await submitComposer(), "sent", "composer must accept the draft prompt");
  await waitFor(
    () => requests.some((request) => JSON.stringify(request.body).includes(DRAFT_TEXT)),
    30_000,
    "materialized prompt reached the provider",
  );
  await waitFor(async () => (await listedSessions()).length === 2, 30_000, "one session materialized");
  const materialized = (await listedSessions()).find((session) => session.id !== sessionA.id);
  assert.ok(materialized, "materialized session must exist");
  await waitFor(async () => {
    const sessions = await listedSessions();
    const fresh = sessions.find((session) => session.id === materialized.id);
    return (fresh?.messageCount ?? 0) >= 2;
  }, 30_000, "materialized session message landed");
  await waitFor(
    () => evaluate(`document.body.innerText.includes(${JSON.stringify(ANSWER_TEXT)})`),
    30_000,
    "materialized answer on screen",
  );
  const finalSessions = await readDurable();
  const fresh = finalSessions.find((session) => session.id === materialized.id);
  const finalRows = await rows();
  record("materialized", {
    sessions: finalSessions,
    rows: finalRows,
    requests: requests.map((request) => ({
      index: request.index,
      prompt: JSON.stringify(request.body).includes(DRAFT_TEXT),
    })),
  });
  assert.equal(finalSessions.length, 2, "exactly one session is materialized");
  assert.equal(fresh?.projectPath, betaProject.path, "the session materializes in the project selected last");
  assert.deepEqual((await rowIds()).sort(), [sessionA.id, materialized.id].sort(), "the materialized session is the only added conversation");
  assert.equal(finalRows.filter((row) => row.id === materialized.id).some((row) => row.active), true, "the materialized session is selected");
  assert.equal(finalSessions.find((session) => session.id === sessionA.id)?.projectPath, alphaProject.path);

  console.log(`US_UI_11_EVIDENCE ${JSON.stringify(evidence)}`);
} finally {
  try {
    ws?.close();
  } catch {}
  if (child.exitCode === null) {
    const exited = once(child, "exit");
    child.kill();
    await Promise.race([exited, delay(10_000)]);
    if (child.exitCode === null) child.kill("SIGKILL");
  }
  await new Promise((resolve) => provider.close(resolve));
}

import { readStoreModule } from "./helpers/source-contracts.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { register } from "node:module";
import test from "node:test";

register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));

const {
  EMPTY_SESSION_WINDOW,
  sessionIsReusableEmpty,
} = await import("../src/lib/session-create.ts");
const { createSessionRuntime } = await import("../src/stores/runtime/session-runtime.ts");
const { createSessionSlice } = await import("../src/stores/slices/session-slice.ts");

const sessionSlice = await readStoreModule("slices/session-slice.ts");
const sessionCoordination = await readStoreModule("runtime/session-coordination.ts");

test("an empty latest session is reusable only when the renderer agrees", () => {
  const empty = { messageCount: 0 };
  assert.equal(sessionIsReusableEmpty(empty), true);
  assert.equal(sessionIsReusableEmpty(empty, {}), true);
  assert.equal(sessionIsReusableEmpty({ messageCount: 1 }), false);
  assert.equal(sessionIsReusableEmpty(empty, { running: true }), false);
  assert.equal(sessionIsReusableEmpty(empty, { liveMessageCount: 1 }), false);
  assert.equal(sessionIsReusableEmpty(empty, { submitted: true }), false);
  assert.equal(
    sessionIsReusableEmpty(empty, {
      running: false,
      liveMessageCount: 0,
      submitted: false,
    }),
    true,
  );
});

test("isolated sessions are never reused for a new task (ADR 0329)", () => {
  const empty = { messageCount: 0 };
  const emptyIsolated = { messageCount: 0, worktree: { branch: "pi-desktop/a", status: "active" } };
  assert.equal(sessionIsReusableEmpty(emptyIsolated), false, "ordinary + must not pick an isolated session");
  assert.equal(sessionIsReusableEmpty(emptyIsolated, { isolated: true }), false);
  assert.equal(sessionIsReusableEmpty(empty, { isolated: true }), false, "isolation always creates a worktree");
  assert.equal(sessionIsReusableEmpty(empty, { isolated: false }), true);
});

test("automation and scheduled sessions are never reused for a new task (#1684)", () => {
  const empty = { messageCount: 0 };
  const emptyScheduled = { messageCount: 0, scheduledRun: true };
  assert.equal(
    sessionIsReusableEmpty(emptyScheduled),
    false,
    "an empty scheduled run session must never be reused for a new task",
  );
  assert.equal(
    sessionIsReusableEmpty({ messageCount: 0, scheduledRun: false }),
    true,
    "an ordinary session with scheduledRun: false is reusable when empty",
  );
  assert.equal(sessionIsReusableEmpty(empty), true);
});

test("empty sessions have a whole, already-known transcript window", () => {
  assert.deepEqual(EMPTY_SESSION_WINDOW, {
    messageStart: 0,
    hasMoreBefore: false,
  });
});

test("new task opens an unpersisted home draft instead of reusing or creating a slot", () => {
  const newSession =
    sessionSlice.match(/newSession: async [\s\S]*?\n    forkSession: async/)?.[0] ?? "";
  assert.ok(newSession.length > 0, "newSession implementation not found");
  assert.match(newSession, /isUnpersistedHomeState/);
  assert.match(newSession, /activeSessionId: undefined/);
  assert.match(newSession, /clearSessionPanes\(\)/);
  assert.doesNotMatch(newSession, /sessionIsReusableEmpty/);
  assert.doesNotMatch(newSession, /latestSessionInScope/);
  assert.doesNotMatch(newSession, /refreshSessions/);
  assert.match(newSession, /pendingNewSessionRequests/);
});

test("creating a session reveals the empty destination before host IO", () => {
  const persist =
    sessionCoordination.match(
      /async function persistSessionAndSelect[\s\S]*?\n  }\n\n  async function materializeDraftSession/,
    )?.[0] ?? "";
  assert.ok(persist.length > 0, "persistSessionAndSelect not found");
  assert.ok(
    persist.indexOf("revealEmptyCreatingSession") <
      persist.indexOf("await api.createSession"),
    "the previous transcript must yield before session.create is awaited",
  );
  assert.doesNotMatch(persist, /refreshSessions/);
  assert.doesNotMatch(persist, /api\.getSession/);
  assert.match(persist, /commitCreatedEmptySession/);
  assert.match(sessionCoordination, /function commitCreatedEmptySession/);
  assert.match(sessionCoordination, /scheduleHomeDraftAdopt/);
  assert.match(persist, /inheritedSessionModelBinding/);
  assert.match(persist, /providerId: inherited\.providerId/);
  assert.match(persist, /modelId: inherited\.modelId/);
  assert.doesNotMatch(persist, /providerId: draftConfig\?\.providerId/);
  assert.doesNotMatch(persist, /modelId: draftConfig\?\.modelId/);
});

test("send and paste wait for an in-flight New Task instead of creating a second session", () => {
  const materialize =
    sessionCoordination.match(
      /async function materializeDraftSession[\s\S]*?\n  }\n\n  return/,
    )?.[0] ?? "";
  assert.match(materialize, /pendingNewSessionRequests/);
  assert.match(materialize, /await pending/);
});

test("opening an unpinned session snapshots its first selected model", () => {
  const select =
    sessionSlice.match(/selectSession: async[\s\S]*?\n    newSession: async/)?.[0] ?? "";
  assert.ok(select.length > 0, "selectSession implementation not found");
  assert.match(select, /sessionNeedsModelPin/);
  assert.match(select, /pinnedSessionModelBinding/);
  assert.match(select, /configureActiveSession/);
  assert.match(select, /api\.configureSession\(id,/);
});


test("New Task returns to an unpersisted home draft without touching durable sessions", async () => {
  const now = "2026-11-17T10:00:00Z";
  let state = {
    activeSessionId: "session-a",
    page: "chat",
    messages: [{ id: "m1", role: "user", content: "hello" }],
    sessions: [
      { id: "session-a", title: "Work", mode: "agent", projectPath: null, messageCount: 1, scheduledRun: false, updatedAt: now },
      { id: "session-empty-b", title: "New task", mode: "agent", projectPath: null, messageCount: 0, scheduledRun: false, updatedAt: "2026-11-17T09:00:00Z" },
    ],
    runningSessions: {},
    sessionMeta: {},
    retainedSessionIds: ["session-a"],
    retainedTranscripts: { "session-a": [{ id: "m1", role: "user", content: "hello" }] },
    pendingPlans: {},
    planningStates: {},
    sessionHistory: {},
    workspace: null,
    draftConfiguration: { mode: "plan" },
    pluginViews: [],
    fileManagerProjects: new Set(),
    fileManagerTabReceipts: {},
    workPanelContexts: {},
    workPanelTabs: [],
    activeWorkPanelTabId: null,
    workPanelOpen: false,
    workPanelFileRequest: null,
  };
  const access = {
    get: () => state,
    set: (patch) => {
      state = { ...state, ...(typeof patch === "function" ? patch(state) : patch) };
    },
  };
  const runtime = createSessionRuntime(access);
  const created = [];
  const slice = createSessionSlice({
    ...access,
    runtime,
    persistSessionAndSelect: async (payload) => {
      created.push(payload);
      return "session-created";
    },
    rememberSessionCompactions: () => {},
    commitForkedSession: () => {},
    withoutRecordKey: (record, key) => {
      const next = { ...record };
      delete next[key];
      return next;
    },
    sessionModeForPlanningState: () => "agent",
    openPlanArtifact: () => {},
    flushPendingSessionConfiguration: async () => {},
  });

  await slice.newSession({ projectPath: null });
  assert.equal(created.length, 0, "New Task must not persist a durable slot");
  assert.equal(state.activeSessionId, undefined);
  assert.deepEqual(state.messages, []);
  assert.deepEqual(state.retainedSessionIds, []);
  assert.deepEqual(state.retainedTranscripts, {});
  assert.equal(state.draftConfiguration, null);
  assert.deepEqual(
    state.sessions.map((session) => session.id),
    ["session-a", "session-empty-b"],
    "existing sessions stay untouched and the old empty row is not reused",
  );
});

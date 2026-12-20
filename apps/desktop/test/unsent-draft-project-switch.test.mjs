import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";

register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));

const { api } = await import("../src/lib/api.ts");
const {
  captureComposerDraft,
  HOME_DRAFT_KEY,
  readComposerDraft,
} = await import("../src/lib/composer-draft-cache.ts");
const { createSessionRuntime } = await import("../src/stores/runtime/session-runtime.ts");
const { createSessionCoordination } = await import("../src/stores/runtime/session-coordination.ts");
const { createSessionSlice } = await import("../src/stores/slices/session-slice.ts");
const { createProjectSlice } = await import("../src/stores/slices/project-slice.ts");

// `rememberProject` keeps the recent-project list in the webview's localStorage.
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: { getItem: () => null, setItem() {}, removeItem() {} },
});

const DRAFT_TEXT = "half typed prompt";

/**
 * A New Task is an unpersisted renderer draft with no host session behind it.
 * Project switches keep the one home draft key and never create or move a
 * durable session; selecting another conversation keeps the unsent home draft
 * in its `__home__` slot for the next New Task.
 */
function fixture(t) {
  const createRequests = [];
  const moveRequests = [];
  let created = 0;
  let state = {
    activeSessionId: undefined,
    page: "chat",
    messages: [],
    sessions: [],
    sessionMeta: {},
    pendingPlans: {},
    planCheckpoints: {},
    planningStates: {},
    runningSessions: {},
    agentStatuses: {},
    latestTurnResults: {},
    sessionOutcomes: {},
    sessionCompactions: {},
    sessionHistory: {},
    retainedSessionIds: [],
    retainedTranscripts: {},
    fileManagerProjects: new Set(),
    fileManagerTabReceipts: {},
    workPanelContexts: {},
    workPanelTabs: [],
    activeWorkPanelTabId: null,
    workPanelOpen: false,
    workPanelFileRequest: null,
    pluginViews: [],
    navStack: [],
    navIndex: -1,
    settings: {},
    providers: [],
    providerModels: {},
    recentModels: [],
    draftConfiguration: null,
    workspace: { path: "/synthetic/project", name: "project" },
    activeProjectPath: "/synthetic/project",
    openProjectPaths: ["/synthetic/project", "/synthetic/other"],
    openProjects: [],
    projectMeta: {},
    queuedPrompts: {},
    refreshSessions: async () => {},
    rememberModel: () => {},
    showToast: () => {},
    resetWorkPanelContext: () => {},
  };
  const get = () => state;
  const set = (update) => {
    state = { ...state, ...(typeof update === "function" ? update(state) : update) };
  };
  const runtime = createSessionRuntime({ get, set });
  const withoutRecordKey = (record, key) => {
    const result = { ...record };
    delete result[key];
    return result;
  };
  t.mock.method(api, "createSession", async (input) => {
    createRequests.push(input);
    const id = `created-${++created}`;
    return {
      session: {
        id,
        title: "New task",
        mode: "agent",
        messageCount: 0,
        projectPath: input.projectPath ?? undefined,
        updatedAt: "2026-11-20T00:00:00Z",
      },
    };
  });
  t.mock.method(api, "moveSessionProject", async (sessionId, projectPath) => {
    moveRequests.push({ sessionId, projectPath });
    const session = state.sessions.find((item) => item.id === sessionId);
    const { projectPath: _old, ...rest } = session;
    return { session: projectPath === null ? rest : { ...rest, projectPath } };
  });
  t.mock.method(api, "setProject", async (path) => ({ workspace: { path, name: "project" } }));
  t.mock.method(api, "clearProject", async () => {});
  t.mock.method(api, "getOnboarding", async () => ({}));

  const coordination = createSessionCoordination({
    get,
    set,
    runtime,
    decorateSessions: (rows) => rows,
    withoutRecordKey,
    untitledTaskTitle: () => "New task",
  });
  const session = createSessionSlice({
    get,
    set,
    runtime,
    decorateSessions: (rows) => rows,
    withoutRecordKey,
    ...coordination,
    getBootstrapGeneration: () => 0,
  });
  const project = createProjectSlice({
    get,
    set,
    runtime,
    withoutRecordKey,
    withProjectDisplayName: (workspace) => workspace,
    promoteProjectPath: (paths, path) => [path, ...paths.filter((item) => item !== path)],
    removeProjectPath: (paths, path) => paths.filter((item) => item !== path),
    upsertWorkspace: (projects, workspace) => [
      ...projects.filter((item) => item.path !== workspace.path),
      workspace,
    ],
    persistCurrentSidebar: () => {},
  });
  Object.assign(state, {
    newSession: session.newSession,
    activateProject: project.activateProject,
    clearProject: project.clearProject,
  });
  return { get, set, project, createRequests, moveRequests, session };
}

test("switching projects keeps the unpersisted New Task draft and its home slot", async (t) => {
  const f = fixture(t);
  const draftKey = HOME_DRAFT_KEY;
  captureComposerDraft(draftKey, DRAFT_TEXT, [], "/synthetic/project");

  await f.get().newSession({ projectPath: "/synthetic/other" });
  assert.equal(f.createRequests.length, 0, "no durable New Task row is created");
  assert.equal(f.moveRequests.length, 0, "nothing durable is moved between projects");
  assert.equal(f.get().activeSessionId, undefined, "the home draft stays active");
  assert.equal(f.get().workspace?.path, "/synthetic/other");
  assert.equal(f.get().activeProjectPath, "/synthetic/other");
  assert.deepEqual(f.get().sessions, []);
  assert.equal(readComposerDraft(draftKey)?.text, DRAFT_TEXT);

  // The Temporary scope is another project switch for the same draft.
  await f.get().newSession({ projectPath: null });
  assert.equal(f.createRequests.length, 0);
  assert.equal(f.moveRequests.length, 0);
  assert.equal(f.get().activeSessionId, undefined);
  assert.equal(f.get().workspace, null);
  assert.equal(readComposerDraft(draftKey)?.text, DRAFT_TEXT);

  // And back into a project: still the same one renderer draft.
  await f.get().newSession({ projectPath: "/synthetic/project" });
  assert.equal(f.createRequests.length, 0);
  assert.equal(f.get().activeSessionId, undefined);
  assert.equal(f.get().workspace?.path, "/synthetic/project");
  assert.equal(readComposerDraft(draftKey)?.text, DRAFT_TEXT);
});

test("a sidebar project switch also keeps the unsent draft without touching sessions", async (t) => {
  const f = fixture(t);
  captureComposerDraft(HOME_DRAFT_KEY, DRAFT_TEXT, [], "/synthetic/project");

  const workspace = await f.project.activateProject("/synthetic/other");
  assert.equal(workspace?.path, "/synthetic/other");
  assert.equal(f.createRequests.length, 0);
  assert.equal(f.moveRequests.length, 0);
  assert.equal(f.get().activeSessionId, undefined);
  assert.equal(f.get().messages.length, 0);
  assert.deepEqual(f.get().sessions, []);
  assert.equal(readComposerDraft(HOME_DRAFT_KEY)?.text, DRAFT_TEXT);

  await f.project.clearProject();
  assert.equal(f.createRequests.length, 0);
  assert.equal(f.get().activeSessionId, undefined);
  assert.equal(f.get().workspace, null);
  assert.equal(readComposerDraft(HOME_DRAFT_KEY)?.text, DRAFT_TEXT);
});

test("New Task from an active conversation leaves that conversation untouched in its project", async (t) => {
  const f = fixture(t);
  const conversation = {
    id: "conv-1",
    title: "Work",
    mode: "agent",
    messageCount: 2,
    projectPath: "/synthetic/project",
    updatedAt: "2026-11-20T00:00:00Z",
  };
  f.set({
    activeSessionId: "conv-1",
    sessions: [conversation],
    messages: [{ id: "m1", role: "user", content: "hi" }],
    retainedSessionIds: ["conv-1"],
    retainedTranscripts: { "conv-1": [{ id: "m1", role: "user", content: "hi" }] },
    draftConfiguration: { mode: "plan" },
  });
  captureComposerDraft("conv-1", "conversation draft", [], "/synthetic/project");

  await f.get().newSession({ projectPath: "/synthetic/other" });
  assert.equal(f.createRequests.length, 0);
  assert.equal(f.moveRequests.length, 0);
  assert.equal(f.get().activeSessionId, undefined);
  assert.deepEqual(f.get().messages, []);
  assert.deepEqual(f.get().retainedSessionIds, []);
  assert.equal(f.get().draftConfiguration, null, "a fresh New Task starts from its own draft configuration");
  assert.equal(
    f.get().sessions.find((item) => item.id === "conv-1").projectPath,
    "/synthetic/project",
    "the finished conversation keeps its project",
  );
  assert.equal(readComposerDraft("conv-1")?.text, "conversation draft");
});

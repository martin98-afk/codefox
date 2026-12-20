import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";
import { PROTOCOL_VERSION } from "@pi-desktop/shared";
import { seedRunningSessionApi } from "./helpers/session-running-fixture.mjs";

register(new URL("./helpers/ts-import-hooks.mjs", import.meta.url));

const { api } = await import("../src/lib/api.ts");
const { useAppStore: store } = await import("../src/stores/app-store.ts");
const { isUntitledEmptyRow } = await import("../src/lib/session-title-utils.ts");

test("legacy untitled empty rows are identified for display filtering and boot cleanup", () => {
  assert.equal(isUntitledEmptyRow({ title: "New task", messageCount: 0 }), true);
  assert.equal(isUntitledEmptyRow({ title: "新建任务", messageCount: 0 }), true);
  assert.equal(isUntitledEmptyRow({ title: "Work", messageCount: 0 }), false, "a renamed row is kept");
  assert.equal(isUntitledEmptyRow({ title: "New task", messageCount: 1 }), false);
  assert.equal(
    isUntitledEmptyRow({ title: "New task", messageCount: 0, worktree: { branch: "x" } }),
    false,
    "an isolated worktree row is not a placeholder",
  );
  assert.equal(
    isUntitledEmptyRow({ title: "New task", messageCount: 0, scheduledRun: true }),
    false,
    "an automation run is not a placeholder",
  );
  assert.equal(
    isUntitledEmptyRow({ title: "New task", messageCount: 0, remoteHostKey: "host" }),
    false,
    "a remote session row is owned by its host",
  );
  assert.equal(
    isUntitledEmptyRow({ title: "New task", messageCount: 0, source: "pi-native" }),
    false,
    "a native Pi row is owned by the sidecar",
  );
  assert.equal(isUntitledEmptyRow({ title: "New task" }), false, "missing count is not an empty draft");
});

test("bootstrap drops and deletes old untitled empty placeholder rows", async (context) => {
  store.setState(store.getInitialState(), true);
  const snapshot = seedRunningSessionApi(api, PROTOCOL_VERSION, []);
  const base = snapshot.sessions[0];
  const row = (id, patch = {}) => ({
    ...base,
    id,
    title: "New task",
    messageCount: 0,
    createdAt: "2026-10-27T00:00:00Z",
    updatedAt: "2026-10-27T00:00:00Z",
    ...patch,
  });
  snapshot.sessions = [
    row("legacy-empty"),
    row("renamed-empty", { title: "Keep me" }),
    row("legacy-with-message", { messageCount: 1 }),
    row("legacy-worktree", { worktree: { branch: "pi-desktop/a", status: "active" } }),
    row("legacy-scheduled", { scheduledRun: true }),
  ];
  api.listSessions = async () => structuredClone(snapshot);
  const deleted = [];
  api.deleteSession = async (id) => {
    deleted.push(id);
  };
  context.after(() => {
    delete api.deleteSession;
  });

  await store.getState().bootstrap();
  const state = store.getState();
  assert.equal(state.healthOk, true, state.error);
  assert.deepEqual(
    state.sessions.map((session) => session.id),
    ["renamed-empty", "legacy-with-message", "legacy-worktree", "legacy-scheduled"],
    "only the untitled empty placeholder leaves renderer state",
  );
  assert.deepEqual(deleted, ["legacy-empty"], "the placeholder is also removed from local storage");
});

import { readComposerModule, readComposerSource, readStoreModule } from "./helpers/source-contracts.mjs";
import assert from "node:assert/strict";
import test from "node:test";
import {
  COMPOSER_INPUT_HISTORY_MAX,
  loadComposerInputHistory,
  rememberComposerInput,
} from "../src/lib/composer-input-history.ts";
import {
  planHistoryNavigation,
  runHistoryStep,
  stepHistoryIndex,
} from "../src/features/chat/composer/input-history.ts";

const KEY = "pi.desktop.composerInputHistory";

function installStorage({ failWrites = false } = {}) {
  const data = new Map();
  const storage = {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => {
      if (failWrites) throw new Error("QuotaExceededError");
      data.set(key, String(value));
    },
    removeItem: (key) => data.delete(key),
  };
  Object.defineProperty(globalThis, "localStorage", {
    value: storage,
    configurable: true,
    writable: true,
  });
  return data;
}

test.afterEach(() => {
  delete globalThis.localStorage;
});

const snap = (text, fileReferences = []) => ({ text, fileReferences });
const texts = () => loadComposerInputHistory().map((entry) => entry.text);

/** Drive `runHistoryStep` the way `useComposerInputHistory.navigate` does. */
function createHarness(history) {
  const state = {
    entries: [],
    index: null,
    applied: [],
    consumed: [],
    keptReferences: [],
  };
  const run = (direction, { draftEmpty, edited = false } = {}) => {
    const result = runHistoryStep({
      entries: state.entries,
      index: state.index,
      keptReferences: state.keptReferences,
      direction,
      draftEmpty,
      edited,
      loadHistory: () => (history === "store" ? loadComposerInputHistory() : history),
      createReference: (reference) => ({ ...reference, attached: true }),
      effects: {
        applyDraft: (text, references, caret) => state.applied.push({ text, references, caret }),
      },
    });
    state.entries = result.entries;
    state.index = result.index;
    state.consumed.push(result.consumed);
    return result;
  };
  return { state, run };
}

test("records shared history newest-first, collapsing consecutive duplicates (AC1)", () => {
  installStorage();
  rememberComposerInput(snap("a"));
  rememberComposerInput(snap("b"));
  rememberComposerInput(snap("b"));
  assert.deepEqual(texts(), ["b", "a"]);
});

test("local file history restores path, size and reference metadata without a source snapshot", () => {
  const storage = installStorage();
  const reference = {
    path: "/synthetic/unavailable-large-file.bin", name: "large-file.bin", kind: "file",
    size: 67108865, localReference: "11111111-2222-4333-8444-555555555555", token: "\ue001",
  };
  rememberComposerInput(snap("Inspect \ue001", [reference]));
  assert.deepEqual(loadComposerInputHistory()[0].fileReferences, [reference]);
  const stored = JSON.parse(storage.get(KEY)).entries[0].fileReferences[0];
  assert.deepEqual(stored, reference, "history stores only the live reference metadata");
  const harness = createHarness("store");
  harness.run("older", { draftEmpty: true });
  assert.deepEqual(harness.state.applied[0].references, [{ ...reference, attached: true }]);
});

test("input recall preserves line selections alongside local disk references", () => {
  installStorage();
  const references = [
    { path: "/project/gpt.py", name: "gpt.py", kind: "file", token: "\ue001", lineRange: { start: 85, end: 86 } },
    { path: "/outside/large.bin", name: "large.bin", kind: "file", token: "\ue002", size: 67108865, localReference: "11111111-2222-4333-8444-555555555555" },
  ];
  rememberComposerInput(snap("Compare \ue001 and \ue002", references));
  assert.deepEqual(loadComposerInputHistory()[0].fileReferences, references);
  const harness = createHarness("store");
  harness.run("older", { draftEmpty: true });
  assert.deepEqual(harness.state.applied[0].references, references.map(row => ({ ...row, attached: true })));
});

test("shared history recalls prompts from every conversation and the empty home (AC1)", () => {
  installStorage();
  assert.deepEqual(texts(), []);
  rememberComposerInput(snap("from A"));
  rememberComposerInput(snap("from B", [{ path: "C:\\w\\b.ts", name: "b.ts" }]));
  assert.deepEqual(texts(), ["from B", "from A"]);
  // The same text later is its own entry; only consecutive duplicates collapse.
  rememberComposerInput(snap("from A"));
  assert.deepEqual(texts(), ["from A", "from B", "from A"]);
});

test("skips empty submissions and caps the shared history (AC1)", () => {
  installStorage();
  rememberComposerInput(snap("   "));
  assert.equal(loadComposerInputHistory().length, 0);
  for (let i = 0; i < COMPOSER_INPUT_HISTORY_MAX + 5; i += 1) {
    rememberComposerInput(snap(`m${i}`));
  }
  const history = loadComposerInputHistory();
  assert.equal(history.length, COMPOSER_INPUT_HISTORY_MAX);
  assert.equal(history[0].text, `m${COMPOSER_INPUT_HISTORY_MAX + 4}`);
});

test("legacy per-conversation buckets merge into the shared history (AC7)", () => {
  const data = installStorage();
  data.set(
    KEY,
    JSON.stringify({
      sessions: [
        { sessionId: "s2", entries: [{ text: "from B", fileReferences: [] }] },
        { sessionId: "s1", entries: [{ text: "from A", fileReferences: [] }] },
        { sessionId: "", entries: [{ text: "dropped", fileReferences: [] }] },
        { entries: [{ text: "dropped too", fileReferences: [] }] },
      ],
    }),
  );
  assert.deepEqual(texts(), ["from B", "from A"]);
  rememberComposerInput(snap("newest"));
  assert.deepEqual(texts(), ["newest", "from B", "from A"]);
  assert.ok(Array.isArray(JSON.parse(data.get(KEY)).entries), "writes the shared shape");
});

test("corrupted or blocked storage yields an empty history (AC7)", () => {
  const data = installStorage();
  data.set(KEY, "{not json");
  assert.deepEqual(loadComposerInputHistory(), []);
  data.set(KEY, JSON.stringify({ sessions: "nope" }));
  assert.deepEqual(loadComposerInputHistory(), []);
  data.set(KEY, JSON.stringify([{ text: "legacy array shape" }]));
  assert.deepEqual(loadComposerInputHistory(), []);
  data.set(KEY, JSON.stringify({ entries: "nope" }));
  assert.deepEqual(loadComposerInputHistory(), []);
  data.set(
    KEY,
    JSON.stringify({
      entries: [{ text: 1 }, { text: "ok", fileReferences: [] }],
    }),
  );
  assert.deepEqual(texts(), ["ok"]);
  data.set(
    KEY,
    JSON.stringify({
      sessions: [
        { sessionId: "s1", entries: [{ text: 1 }, { text: "ok", fileReferences: [] }] },
        { sessionId: "", entries: [] },
        { entries: [] },
      ],
    }),
  );
  assert.deepEqual(texts(), ["ok"]);
  delete globalThis.localStorage;
  assert.deepEqual(loadComposerInputHistory(), []);
  installStorage({ failWrites: true });
  assert.doesNotThrow(() => rememberComposerInput(snap("x")));
});

test("browse index walks older, clamps, and unwinds (AC2)", () => {
  const len = 2;
  let index = null;
  const seen = [];
  for (const direction of ["older", "older", "older", "newer", "newer"]) {
    index = stepHistoryIndex(index, direction, len);
    seen.push(index);
  }
  assert.deepEqual(seen, [0, 1, 1, 0, null]);
  assert.equal(stepHistoryIndex(null, "newer", len), null);
  assert.equal(stepHistoryIndex(null, "older", 0), null);
});

test("an empty draft starts a browse and walks both directions (AC2)", () => {
  const plan = (index, direction, draftEmpty = true) =>
    planHistoryNavigation({ index, direction, length: 3, draftEmpty });
  assert.deepEqual(plan(null, "older"), { action: "load", index: 0 });
  assert.deepEqual(plan(0, "older"), { action: "load", index: 1 });
  assert.deepEqual(plan(2, "older"), { action: "keep" });
  assert.deepEqual(plan(2, "newer"), { action: "load", index: 1 });
  assert.deepEqual(plan(0, "newer"), { action: "exit" });
  assert.deepEqual(plan(null, "newer"), { action: "ignore" });
  assert.deepEqual(
    planHistoryNavigation({ index: null, direction: "older", length: 0, draftEmpty: true }),
    { action: "ignore" },
  );
});

test("an unsent draft and an edited entry keep the arrows native (AC3, AC4)", () => {
  assert.deepEqual(
    planHistoryNavigation({ index: null, direction: "older", length: 5, draftEmpty: false }),
    { action: "ignore" },
  );
  assert.deepEqual(
    planHistoryNavigation({ index: null, direction: "newer", length: 5, draftEmpty: false }),
    { action: "ignore" },
  );
  assert.deepEqual(
    planHistoryNavigation({ index: null, direction: "older", length: 5, draftEmpty: true }),
    { action: "load", index: 0 },
  );
});

test("recall walks the shared history and unwinds to empty (AC2)", () => {
  installStorage();
  rememberComposerInput(snap("m1"));
  rememberComposerInput(snap("m2"));
  rememberComposerInput(snap("m3"));
  const { state, run } = createHarness("store");
  run("older", { draftEmpty: true });
  run("older", { draftEmpty: false });
  run("older", { draftEmpty: false });
  run("older", { draftEmpty: false });
  run("newer", { draftEmpty: false });
  run("newer", { draftEmpty: false });
  run("newer", { draftEmpty: false });
  assert.deepEqual(
    state.applied.map((step) => step.text),
    ["m3", "m2", "m1", "m2", "m3", ""],
  );
  assert.deepEqual(state.consumed, [true, true, true, true, true, true, true]);
  assert.equal(state.index, null, "passing the newest entry leaves the draft empty");
  assert.equal(state.applied.at(-1).caret, 0);
});

test("a recalled entry brings its own references back (AC6)", () => {
  const entry = {
    text: "see the shot",
    fileReferences: [
      { path: "C:\\scratch\\s1\\a.png", name: "a.png", kind: "image", token: "\ue001" },
      { path: "src/foo.ts", name: "foo.ts", kind: "file", token: "\ue002" },
    ],
  };
  const { state, run } = createHarness([entry]);
  run("older", { draftEmpty: true });
  assert.equal(state.applied[0].text, "see the shot");
  assert.deepEqual(
    state.applied[0].references.map((reference) => reference.path),
    ["C:\\scratch\\s1\\a.png", "src/foo.ts"],
  );
  assert.equal(state.applied[0].caret, entry.text.length);
});

test("a fresh arrow with text and an edit behind the entry are both native (AC3, AC4)", () => {
  const history = [
    { text: "m2", fileReferences: [] },
    { text: "m1", fileReferences: [] },
  ];
  const { state, run } = createHarness(history);
  assert.equal(run("older", { draftEmpty: false }).consumed, false);
  assert.equal(run("newer", { draftEmpty: false }).consumed, false);
  assert.equal(state.applied.length, 0, "an unsent draft is never replaced");

  run("older", { draftEmpty: true });
  assert.equal(state.applied.length, 1);
  // The user typed into the recalled entry: the next arrow is a caret move.
  assert.equal(run("older", { draftEmpty: false, edited: true }).consumed, false);
  assert.equal(state.applied.length, 1);
  assert.equal(state.index, null, "editing ends browsing");
  // Deleting back to empty starts a fresh browse from the newest entry.
  run("older", { draftEmpty: true });
  assert.deepEqual(state.applied.at(-1).text, "m2");
});

test("keydown order: IME guard < autocomplete < history < send (AC5)", async () => {
  const source = await readComposerModule("ComposerInput.tsx");
  const start = source.indexOf("onKeyDown={(event: ReactKeyboardEvent");
  const handler = source.slice(start, source.indexOf("        />", start));
  const ime = handler.indexOf("event.nativeEvent.isComposing");
  const autocomplete = handler.indexOf("composerAc.hasItems");
  const history = handler.indexOf("onHistoryNavigate(");
  const send = handler.search(
    /event\.key === "Enter"\s*&&\s*!event\.shiftKey\s*&&\s*\(enterToSend/,
  );
  assert.ok(ime > -1 && autocomplete > ime, "IME guard runs before autocomplete");
  assert.ok(history > autocomplete, "autocomplete keeps arrow priority over history");
  assert.ok(send > history, "history branch precedes the send branch");
  const branch = handler.slice(handler.lastIndexOf("if (", history), history);
  for (const modifier of ["shiftKey", "altKey", "metaKey", "ctrlKey"]) {
    assert.ok(branch.includes(`!event.${modifier}`), `history ignores ${modifier} arrows`);
  }
});

test("accepted history uses sendPrompt's materialized session, not later global selection", async () => {
  const source = await readComposerModule("hooks/useComposerSubmit.ts");
  assert.match(source, /let acceptedSessionId = activeSessionId \?\? undefined;/);
  assert.match(source, /const captureAcceptedSession = \(sessionId: string\) => \{\s*acceptedSessionId = sessionId;/);
  assert.match(source, /activeSessionId \?\? undefined,\s*captureAcceptedSession/);
  assert.match(source, /if \(acceptedSessionId\) recordHistory\?\.\(submittedDraft\);/);
  assert.match(
    source,
    /const accepted = await submitWithLatestDraftRestore\(\s*submittedDraftKey,[\s\S]*?\(\) => draft\.restoreDraftForKey\(submittedDraftKey, submittedDraft\),\s*\);\s*if \(accepted\) remember\(\);/,
  );
  const blocked = source.slice(
    source.indexOf('dispatch.action === "blocked"'),
    source.indexOf('dispatch.action === "dispatch"'),
  );
  assert.ok(!blocked.includes("remember()"), "blocked slash commands are not recorded");
});

test("sendPrompt returns the accepted session for Home history recording", async () => {
  const source = await readStoreModule("slices/queue-slice.ts");
  const sendPrompt = source.slice(
    source.indexOf("sendPrompt: async (content, draft, requestedSessionId, onAccepted)"),
  );
  assert.ok(sendPrompt.length > 0, "sendPrompt implementation not found");
  assert.match(
    sendPrompt,
    /await api\.prompt\(\{[\s\S]*?\}\);[\s\S]*?onAccepted\?\.\(startedIn\);\s*return true/,
  );
  assert.match(
    sendPrompt,
    /const accepted = await get\(\)\.enqueuePrompt\(content, draft, sessionId\);\s*if \(accepted\) onAccepted\?\.\(sessionId\);\s*return accepted/,
  );
  const submit = await readComposerModule("hooks/useComposerSubmit.ts");
  assert.match(submit, /captureAcceptedSession = \(sessionId: string\) => \{\s*acceptedSessionId = sessionId;/);
  assert.match(submit, /activeSessionId \?\? undefined,\s*captureAcceptedSession/);
  assert.doesNotMatch(submit, /activeSessionId \?\? useAppStore\.getState\(\)\.activeSessionId/);
});

test("history is recorded across the accepted composer paths", async () => {
  const source = await readComposerModule("hooks/useComposerSubmit.ts");
  const recordCalls = source.match(/remember\(\);/g) ?? [];
  assert.equal(recordCalls.length, 4, "mode, extension, palette, and prompt paths record");
});

test("the composer wires recall, its exits, and the record point (AC3)", async () => {
  const composer = await readComposerSource();
  const hook = await readComposerModule("hooks/useComposerInputHistory.ts");
  // The behaviour under test above is the one the hook actually runs.
  assert.match(hook, /runHistoryStep\(\{/);
  assert.match(hook, /loadHistory: \(\) => loadComposerInputHistory\(\)/);
  assert.match(hook, /draft\.draftRevision\(draftKey\) !== appliedRevisionRef\.current/);
  assert.match(hook, /useEffect\(\(\) => \{\s*exitBrowsing\(\);\s*\}, \[draftKey\]\);/);
  assert.match(composer, /onInput=\{\(source, caret, composing\) => \{\s*inputHistory\.exitBrowsing\(\);/);
  assert.match(composer, /onHistoryNavigate=\{inputHistory\.navigate\}/);
  assert.match(composer, /recordHistory: inputHistory\.record/);
  // Both submit entry points — the composer's Enter and the toolbar's Send —
  // leave browsing before the draft is cleared.
  assert.match(
    composer,
    /const submitFromComposer = \(steering\?: boolean\) => \{\s*inputHistory\.exitBrowsing\(\);\s*return submit\(revisionPlan \? false : steering\);\s*\};/,
  );
  assert.match(composer, /onSubmit=\{\(steering\) => void submitFromComposer\(steering\)\}/);
  assert.match(composer, /submit=\{submitFromComposer\}/);
});

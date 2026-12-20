/**
 * `@query` in the composer also searches conversations. Drives the real draft,
 * completions, input and menu against a stubbed session search, then checks the
 * accepted chip is a session reference that serializes to a `pi-desktop://` link.
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { repositoryRoot, resolveElectronBinary } from "../../../scripts/e2e/boot.mjs";

const root = repositoryRoot();
const { build } = createRequire(join(root, "packages/agent-runtime/package.json"))("esbuild");

const fixture = String.raw`
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { catalogs, flattenCatalog } from "@pi-desktop/i18n";
import { serializeComposerFileReferences } from "@pi-desktop/shared";
import { useComposerDraft } from "../../apps/desktop/src/features/chat/composer/hooks/useComposerDraft";
import { useComposerCompletions } from "../../apps/desktop/src/features/chat/composer/hooks/useComposerCompletions";
import { ComposerInput } from "../../apps/desktop/src/features/chat/composer/ComposerInput";
import { ComposerAutocomplete } from "../../apps/desktop/src/components/ComposerAutocomplete";
import { setEditorCaret } from "../../apps/desktop/src/features/chat/composer/editor";
import { api } from "../../apps/desktop/src/lib/api";
import { useAppStore } from "../../apps/desktop/src/stores/app-store";

const queries = [];
const hit = (session, matches = [], projectName = null) => ({
  session: { id: session.id, title: session.title, updatedAt: "2026-01-01T00:00:00.000Z", ...session },
  projectName,
  metadataMatch: true,
  messageCount: matches.length,
  matches,
});
api.fsIndex = async () => ({ entries: [{ path: "src/app.ts", kind: "file" }], truncated: false });
api.searchSessions = async (query, offset = 0) => {
  queries.push(query);
  return {
    hits: [
      hit({ id: "s-current", title: "Current Conversation" }),
      hit({ id: "s-run", title: "Automation Run", scheduledRun: true }),
      hit({ id: "remote:s-remote", title: "Remote Conversation", source: "remote" }),
      hit({ id: "s-other", title: "App Conversation" }, [
        { messageId: "m1", role: "user", createdAt: "2026-01-01T00:00:00.000Z", snippet: "app details" },
      ], "repo"),
    ],
    nextOffset: null,
  };
};

await i18n.use(initReactI18next).init({ lng: "en", keySeparator: false,
  resources: { en: { translation: flattenCatalog(catalogs.en) } },
  interpolation: { escapeValue: false } });
useAppStore.setState({
  activeSessionId: "s-current",
  workspace: { path: "/repo", name: "repo" },
  sessions: [
    { id: "s-current", title: "Current Conversation", updatedAt: "2026-01-05T00:00:00.000Z", projectPath: "/repo" },
    { id: "s-run", title: "Automation Run", scheduledRun: true, updatedAt: "2026-01-06T00:00:00.000Z" },
    { id: "remote:s-remote", title: "Remote Conversation", source: "remote", updatedAt: "2026-01-07T00:00:00.000Z" },
    { id: "s-untitled", title: "New chat", updatedAt: "2026-01-08T00:00:00.000Z" },
    { id: "s-recent", title: "Recent Conversation", updatedAt: "2026-01-02T00:00:00.000Z", projectPath: "/work/repo" },
    { id: "s-older", title: "Older Conversation", updatedAt: "2026-01-01T00:00:00.000Z" },
  ],
});

const noop = () => {};
let draft;
function Fixture() {
  draft = useComposerDraft({
    variant: "docked", activeSessionId: "s-current", workspacePath: "/repo",
    sessions: [{ id: "s-current" }], composerPrefill: null, clearComposerPrefill: noop,
    t: (key) => key, invalidateComposerTransforms: noop, inputBlocked: false,
  });
  const completions = useComposerCompletions({
    value: draft.value, cursor: draft.cursor, composing: draft.composing, enabled: true,
    referenceSessionId: "s-current", fileReferencesRef: draft.fileReferencesRef,
    applyEditorDraft: draft.applyEditorDraft, handleInput: draft.handleInput,
    invalidateComposerTransforms: noop,
  });
  return <>
    <ComposerInput inputRef={draft.ref} value={draft.value} placeholderText="" placeholderKey="fixture"
      inputBlocked={false} pasting={false} enterToSend={false} runActive={false}
      composerAc={completions.ac} onPaste={noop} onAcceptCompletion={completions.acceptCompletion}
      onSubmit={noop} onInsertNewline={noop} onHistoryNavigate={() => false}
      onInput={(source, caret, composing) => completions.handleInput(source, caret, composing)}
      onCompositionStart={() => draft.setComposing(true)}
      onCompositionEnd={() => draft.setComposing(false)}
      onSettledInput={() => draft.setComposing(false)} onFocus={noop} onBlur={noop} />
    <ComposerAutocomplete anchorRef={draft.ref} ac={completions.ac} onAccept={completions.acceptCompletion} />
  </>;
}

const rootNode = createRoot(document.getElementById("root"));
const settle = async () => {
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await new Promise((resolve) => setTimeout(resolve, 40));
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
};
const editor = () => document.querySelector(".composer-input");
const options = () => [...document.querySelectorAll('[role="option"]')].map((row) => row.getAttribute("aria-label"));
const headings = () => [...document.querySelectorAll(".composer-model-group-label")].map((row) => row.textContent);
function check(condition, message) {
  if (!condition) throw new Error(message + " options=" + JSON.stringify(options()) + " headings=" + JSON.stringify(headings()));
}
async function until(predicate, message) {
  for (let n = 0; n < 300; n += 1) {
    if (predicate()) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  check(false, message);
}
async function type(text) {
  const el = editor();
  el.textContent = text;
  setEditorCaret(el, text.length);
  el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: text }));
  await settle();
}

window.sessionMentionProbe = async () => {
  flushSync(() => rootNode.render(<Fixture />));
  await settle();
  editor().focus();

  await type("@");
  await until(() => options().includes("src/app.ts"), "the @ menu did not open");
  await until(() => options().includes("Recent Conversation"), "a bare @ must list recent conversations");
  check(queries.length === 0, "a bare @ must not search conversations");
  check(headings()[0] === "Conversations", "the Conversations group must lead the menu");
  check(options().indexOf("Recent Conversation") < options().indexOf("Older Conversation"), "recent conversations sort by update time");
  check(options().indexOf("Older Conversation") < options().indexOf("src/app.ts"), "conversations sit above files");
  check(!options().includes("Current Conversation") && !options().includes("Automation Run") &&
    !options().includes("Remote Conversation") && !options().includes("New chat"),
    "bare @ must hide current, automation, remote and untitled sessions");
  const recentRow = [...document.querySelectorAll('[role="option"]')]
    .find((item) => item.getAttribute("aria-label") === "Recent Conversation");
  check(recentRow.textContent.includes("repo"), "a recent conversation row shows its project");

  await type("@app");
  await until(() => options().includes("App Conversation"), "the session hit was not listed");
  check(queries.length === 1 && queries[0] === "app", "searched the wrong session query");
  check(JSON.stringify(headings()) === JSON.stringify(["Conversations", "Files"]), "mixed list headings");
  check(options().indexOf("App Conversation") < options().indexOf("src/app.ts"), "conversations sit above files");
  check(!options().includes("Current Conversation"), "the current conversation must not be offered");
  check(!options().includes("Automation Run"), "automation transcripts must not be offered");
  check(!options().includes("Remote Conversation"), "remote conversations cannot be session links");
  const row = [...document.querySelectorAll('[role="option"]')]
    .find((item) => item.getAttribute("aria-label") === "App Conversation");
  check(row.querySelector(".composer-ac-hl")?.textContent === "App", "the typed part of the title was not highlighted");
  check(row.textContent.includes("app details"), "the message snippet did not explain the hit");

  editor().dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  await settle();
  const chip = editor().querySelector('.composer-chip[data-session-id="s-other"]');
  check(chip && chip.dataset.kind === "session", "accepting did not place a session chip");
  check(chip.textContent.includes("Conversation · App Conversation"), "the chip lost the conversation label");
  const references = draft.fileReferencesRef.current;
  check(references.length === 1 && references[0].kind === "session" && references[0].path === "s-other",
    "the accepted row did not create a session reference");
  const serialized = serializeComposerFileReferences(draft.value + " explain it", references);
  check(serialized === "pi-desktop://session/s-other explain it",
    "the submitted prompt lost the session link: " + serialized);
  check(!options().length, "the menu must close after accepting");

  flushSync(() => rootNode.unmount());
  return { passed: true, queries };
};
`;

test("an @ query searches conversations and inserts a session reference chip", {
  skip: process.platform === "linux" && !process.env.DISPLAY ? "Electron requires a display" : false,
}, async () => {
  const temp = await mkdtemp(join(tmpdir(), "pi-session-mention-ui-"));
  try {
    await build({
      stdin: { contents: fixture, resolveDir: join(root, "scripts/e2e"), loader: "tsx" },
      outfile: join(temp, "renderer.js"),
      bundle: true,
      platform: "browser",
      format: "esm",
      jsx: "automatic",
      define: { "process.env.NODE_ENV": '"production"' },
      alias: {
        "@pi-desktop/i18n": join(root, "packages/i18n/src"),
        "@pi-desktop/shared": join(root, "packages/shared/src"),
        react: join(root, "apps/desktop/node_modules/react"),
        "react-dom": join(root, "apps/desktop/node_modules/react-dom"),
        i18next: join(root, "apps/desktop/node_modules/i18next"),
        "react-i18next": join(root, "apps/desktop/node_modules/react-i18next"),
      },
      nodePaths: [join(root, "apps/desktop/node_modules")],
    });
    await writeFile(join(temp, "index.html"),
      '<!doctype html><meta charset="utf-8"><div id="root"></div><script type="module" src="renderer.js"></script>');
    await writeFile(join(temp, "main.cjs"), `
const { app, BrowserWindow } = require("electron");
const path = require("node:path");
app.setPath("userData", path.join(__dirname, "profile"));
app.whenReady().then(async () => {
  // Hidden Windows windows need offscreen painting to advance animation frames.
  const win = new BrowserWindow({ show: false, width: 900, height: 700,
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false,
      offscreen: process.platform === "win32" } });
  win.webContents.on("console-message", (event) => console.error(event.message));
  try {
    await win.loadFile(path.join(__dirname, "index.html"));
    console.log("SESSION_MENTION_PROBE " + JSON.stringify(await win.webContents.executeJavaScript("window.sessionMentionProbe()")));
    app.exit(0);
  } catch (error) { console.error(error?.stack ?? error); app.exit(1); }
});`);
    const env = { ...process.env };
    delete env.ELECTRON_RUN_AS_NODE;
    const child = spawn(resolveElectronBinary(root).electronBinary, [join(temp, "main.cjs")], {
      env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let output = "";
    for (const stream of [child.stdout, child.stderr]) {
      stream.setEncoding("utf8");
      stream.on("data", (chunk) => { output += chunk; });
    }
    const timer = setTimeout(() => child.kill("SIGKILL"), 60_000);
    let code;
    try {
      code = await new Promise((resolve, reject) => {
        child.once("error", reject);
        child.once("close", resolve);
      });
    } finally {
      clearTimeout(timer);
    }
    assert.equal(code, 0, output.slice(-6000));
    const line = output.split(/\r?\n/).find((item) => item.startsWith("SESSION_MENTION_PROBE "));
    assert.ok(line, output.slice(-6000));
    const result = JSON.parse(line.slice("SESSION_MENTION_PROBE ".length));
    assert.equal(result.passed, true);
    assert.deepEqual(result.queries, ["app"]);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

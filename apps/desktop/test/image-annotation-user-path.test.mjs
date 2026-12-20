/**
 * Composer image previews stay Codex-like: attached images show as a large
 * tile above the input, clicking opens the modal preview, the wheel zooms by
 * default, annotation marks compose into the replaced attachment, and the
 * transcript viewer's "Inject into input" appends the annotated PNG through
 * the real composer bridge. Runs in Electron with only the host IPC mock.
 */
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { promisify } from "node:util";
import { deflateSync } from "node:zlib";
import { build } from "esbuild";
import { repositoryRoot, resolveElectronBinary } from "../../../scripts/e2e/boot.mjs";

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let value = n;
    for (let k = 0; k < 8; k += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    table[n] = value >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let value = 0xffffffff;
  for (const byte of buffer) value = CRC_TABLE[(value ^ byte) & 0xff] ^ (value >>> 8);
  return (value ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuffer = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function makePng(width, height) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y += 1) {
    const row = y * (width * 4 + 1);
    raw[row] = 0;
    for (let x = 0; x < width; x += 1) {
      const offset = row + 1 + x * 4;
      raw[offset] = 60;
      raw[offset + 1] = 120;
      raw[offset + 2] = 220;
      raw[offset + 3] = 255;
    }
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", header),
    pngChunk("IDAT", deflateSync(raw)),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

const PNG_BASE64 = makePng(200, 120).toString("base64");

const fixture = String.raw`
import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { en } from "../../../packages/i18n/src/locales/en/index.ts";
import { useComposerDraft } from "./features/chat/composer/hooks/useComposerDraft";
import { useComposerAttachments } from "./features/chat/composer/hooks/useComposerAttachments";
import { ComposerInput } from "./features/chat/composer/ComposerInput";
import { ImageViewer } from "./features/chat/transcript/ImageViewer";
import { writeComposerDraft } from "./lib/composer-draft-cache";
import { nextChipToken } from "./features/chat/composer/editor";
import { api } from "./lib/api";
import { useAppStore } from "./stores/app-store";
import "./styles/globals.css";
import "./styles/generated-images.css";

const PNG = "data:image/png;base64,${PNG_BASE64}";
const requests = [];
api.fsReadImageDataUrl = async () => ({ kind: "image", dataUrl: PNG });
api.fsReveal = async () => ({ ok: true });
api.pasteFiles = async (sessionId, files) => {
  const file = files[0];
  const bytes = new Uint8Array(file.data);
  requests.push({
    sessionId,
    name: file.name,
    mimeType: file.mimeType,
    size: bytes.byteLength,
    signature: Array.from(bytes.slice(0, 8)),
  });
  return {
    files: [{
      path: "/scratch/staged-" + requests.length + ".png",
      name: file.name,
      kind: "image",
      mimeType: file.mimeType,
      size: bytes.byteLength,
    }],
  };
};

await i18n.use(initReactI18next).init({
  lng: "en",
  resources: { en: { translation: en } },
  interpolation: { escapeValue: false },
});
useAppStore.setState({
  activeSessionId: "s1",
  activeProjectPath: "/repo",
  workspace: { path: "/repo", name: "repo" },
  sessions: [{ id: "s1", title: "s1", projectPath: "/repo" }],
});
const token = nextChipToken();
writeComposerDraft("s1", {
  text: token,
  fileReferences: [{
    path: "/scratch/image.png",
    name: "image.png",
    kind: "image",
    mimeType: "image/png",
    token,
  }],
});

const noop = () => {};
const emptyAc = {
  open: false,
  mode: null,
  items: [],
  hasItems: false,
  highlight: 0,
  setHighlight: noop,
  truncated: false,
  noWorkspace: true,
  close: noop,
};

function Fixture() {
  const draft = useComposerDraft({
    variant: "docked",
    activeSessionId: "s1",
    workspacePath: "/repo",
    sessions: [{ id: "s1" }],
    composerPrefill: null,
    clearComposerPrefill: noop,
    t: (key, options) => i18n.t(key, options),
    invalidateComposerTransforms: noop,
    inputBlocked: false,
  });
  const attachments = useComposerAttachments({
    draft,
    activeSessionId: "s1",
    draftKey: draft.draftKey,
    inputBlocked: false,
    largePasteThreshold: 600,
    t: (key, options) => i18n.t(key, options),
  });
  window.probe.draft = draft;
  return (
    <ComposerInput
      imagePreview={draft.imagePreview}
      onRemoveImage={draft.removeImage}
      inputRef={draft.ref}
      value={draft.value}
      placeholderText="Ask"
      placeholderKey="fixture"
      inputBlocked={false}
      pasting={attachments.pasting}
      enterToSend={false}
      runActive={false}
      composerAc={emptyAc}
      onCopy={attachments.copySelection}
      onPaste={attachments.pasteClipboardFiles}
      onAcceptCompletion={noop}
      onSubmit={noop}
      onInsertNewline={noop}
      onHistoryNavigate={() => false}
      onInput={(source, caret, composing) => draft.handleInput(source, caret, composing)}
      onCompositionStart={() => draft.setComposing(true)}
      onCompositionEnd={() => draft.setComposing(false)}
      onSettledInput={() => draft.setComposing(false)}
      onFocus={noop}
      onBlur={noop}
    />
  );
}

function ViewerHost() {
  const [open, setOpen] = useState(true);
  const focusReturnRef = useRef(null);
  const item = {
    kind: "local",
    key: "image",
    label: "image.png",
    thumbnailText: "1",
    path: "/scratch/image.png",
    mimeType: "image/png",
    downloadName: () => "image.png",
    openInSidePanel: noop,
    reveal: noop,
  };
  return open ? (
    <ImageViewer
      items={[item]}
      selectedIndex={0}
      onSelect={noop}
      onClose={() => setOpen(false)}
      focusReturnRef={focusReturnRef}
    />
  ) : null;
}

window.probe = {
  draft: null,
  requests,
  token,
  openViewer() {
    const host = document.createElement("div");
    host.id = "viewer-host";
    document.body.appendChild(host);
    flushSync(() => createRoot(host).render(<ViewerHost />));
  },
};

flushSync(() => createRoot(document.getElementById("root")).render(<Fixture />));
`;

const runner = `
const { app, BrowserWindow } = require("electron");
const assert = require("node:assert/strict");
const { join } = require("node:path");
app.setPath("userData", join(__dirname, "profile"));
const watchdog = setTimeout(() => { console.error("watchdog expired"); app.exit(1); }, 60_000);
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, width: 1000, height: 800, webPreferences: { backgroundThrottling: false } });
  const evaluate = (source) => win.webContents.executeJavaScript(source, true);
  const wait = async (source, label) => {
    const deadline = Date.now() + 10_000;
    while (!(await evaluate(source))) {
      if (Date.now() > deadline) throw Error("Timed out: " + (label ?? source) + "\\n" + await evaluate("document.body.innerText"));
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
  };
  const clickText = (selector, text) => evaluate(
    "(() => { const el = [...document.querySelectorAll(" + JSON.stringify(selector) + ")]"
    + ".find((node) => node.textContent.trim() === " + JSON.stringify(text) + ");"
    + " if (!el) throw new Error('Missing ' + " + JSON.stringify(selector + ":" + text) + " + ' in ' + document.body.innerText);"
    + " el.click(); })()"
  );
  const drawStroke = (selector) => evaluate(
    "(() => { const el = document.querySelector(" + JSON.stringify(selector) + ");"
    + " if (!el) throw new Error('Missing canvas');"
    + " const r = el.getBoundingClientRect();"
    + " if (r.width < 20 || r.height < 10) throw new Error('Canvas too small: ' + JSON.stringify({ w: r.width, h: r.height }));"
    + " const fire = (type, fx, fy) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true,"
    + " pointerId: 11, pointerType: 'mouse', isPrimary: true, button: 0, buttons: type === 'pointerup' ? 0 : 1,"
    + " clientX: r.left + r.width * fx, clientY: r.top + r.height * fy }));"
    + " fire('pointerdown', 0.2, 0.25); fire('pointermove', 0.5, 0.5); fire('pointermove', 0.8, 0.75); fire('pointerup', 0.8, 0.75);"
    + " })()"
  );
  const frames = () => evaluate("new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))");

  await win.loadFile(join(__dirname, "index.html"));
  win.webContents.focus();
  await wait("Boolean(window.probe && window.probe.draft)");
  await wait("document.querySelector('.composer-image-tile img')?.naturalWidth === 200", "composer image tile");
  const layout = await evaluate(
    "(() => { const tile = document.querySelector('.composer-image-tile img').getBoundingClientRect();"
    + " const input = document.querySelector('.composer-input').getBoundingClientRect();"
    + " return { width: tile.width, height: tile.height, tileBottom: tile.bottom, inputTop: input.top }; })()"
  );
  assert.ok(layout.width >= 150 && layout.height >= 80, "tile shows a large preview: " + JSON.stringify(layout));
  assert.ok(layout.height <= 200.5, "tile preview stays bounded: " + JSON.stringify(layout));
  assert.ok(layout.tileBottom <= layout.inputTop + 1, "the preview sits above the input: " + JSON.stringify(layout));

  // Transcript viewer: annotate, then inject the composed PNG into the composer.
  await evaluate("window.probe.openViewer()");
  await wait("Boolean(document.querySelector('dialog.generated-image-viewer[open] .image-annotation-bar'))", "viewer annotation bar");
  await wait("document.querySelector('dialog.generated-image-viewer[open] .generated-image-viewer-viewport img')?.naturalWidth === 200", "viewer image");
  await clickText("dialog.generated-image-viewer[open] .image-annotation-bar button", "Annotate");
  await wait("Boolean(document.querySelector('dialog.generated-image-viewer[open] .image-annotation-canvas[data-drawing=true]'))", "viewer canvas");
  await drawStroke("dialog.generated-image-viewer[open] .image-annotation-canvas");
  await frames();
  assert.equal(await evaluate("(() => { const el = document.querySelector('dialog.generated-image-viewer[open] .image-annotation-canvas'); const data = el.getContext('2d').getImageData(0, 0, el.width, el.height).data; for (let i = 3; i < data.length; i += 4) if (data[i] > 0) return true; return false; })()"), true, "stroke paints on the annotation canvas");
  await clickText("dialog.generated-image-viewer[open] .image-annotation-bar button", "Done");
  await wait("!document.querySelector('dialog.generated-image-viewer[open]')", "viewer closes after injecting");
  await wait("window.probe.requests.length === 1", "annotated image staged");
  await wait("document.querySelectorAll('.composer-image-tile').length === 2", "injected image added to the draft");
  let request = (await evaluate("window.probe.requests"))[0];
  assert.equal(request.name, "image-annotated.png");
  assert.equal(request.mimeType, "image/png");
  assert.deepEqual(request.signature, [137, 80, 78, 71, 13, 10, 26, 10]);

  // Composer preview: wheel zooms by default and annotation replaces the attachment.
  await evaluate("document.querySelector('.composer-image-tile-open').click()");
  await wait("Boolean(document.querySelector('dialog.composer-image-preview[open] .image-annotation-bar'))", "preview annotation bar");
  await wait("document.querySelector('dialog.composer-image-preview[open] .composer-image-preview-viewport img')?.naturalWidth === 200", "preview image");
  const zoomBefore = await evaluate("Number.parseFloat(document.querySelector('dialog.composer-image-preview[open] .composer-image-preview-controls output').textContent)");
  await evaluate(
    "document.querySelector('dialog.composer-image-preview[open] .composer-image-preview-viewport')"
    + ".dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: -120 }))"
  );
  await wait(
    "Number.parseFloat(document.querySelector('dialog.composer-image-preview[open] .composer-image-preview-controls output')?.textContent ?? '0') > " + zoomBefore,
    "wheel zooms the preview"
  );
  await clickText("dialog.composer-image-preview[open] .image-annotation-bar button", "Annotate");
  await wait("Boolean(document.querySelector('dialog.composer-image-preview[open] .image-annotation-canvas[data-drawing=true]'))", "preview canvas");
  await drawStroke("dialog.composer-image-preview[open] .image-annotation-canvas");
  await frames();
  assert.equal(await evaluate("(() => { const el = document.querySelector('dialog.composer-image-preview[open] .image-annotation-canvas'); const data = el.getContext('2d').getImageData(0, 0, el.width, el.height).data; for (let i = 3; i < data.length; i += 4) if (data[i] > 0) return true; return false; })()"), true, "stroke paints on the composer preview canvas");
  await clickText("dialog.composer-image-preview[open] .image-annotation-bar button", "Done");
  await wait("!document.querySelector('dialog.composer-image-preview[open]')", "preview closes after replacing");
  await wait("window.probe.requests.length === 2", "replacement image staged");
  request = (await evaluate("window.probe.requests"))[1];
  assert.equal(request.name, "image-annotated.png");
  assert.equal(request.mimeType, "image/png");
  assert.deepEqual(request.signature, [137, 80, 78, 71, 13, 10, 26, 10]);
  const replaced = await evaluate(
    "(() => { const refs = window.probe.draft.fileReferences; const value = window.probe.draft.value;"
    + " return { count: refs.length, paths: refs.map((ref) => ref.path), tokens: Array.from(value).filter((ch) => ch.charCodeAt(0) >= 0xe000 && ch.charCodeAt(0) <= 0xf8ff).length }; })()"
  );
  assert.equal(replaced.count, 2);
  assert.ok(replaced.paths.includes("/scratch/staged-2.png"), JSON.stringify(replaced));
  assert.equal(replaced.tokens, 2);
  assert.equal(await evaluate("document.querySelectorAll('.composer-image-tile').length"), 2);
  const tileMetrics = await evaluate(
    "(() => [...document.querySelectorAll('.composer-image-tile')].map((tile) => {"
    + " const rect = tile.getBoundingClientRect(); const img = tile.querySelector('img');"
    + " const style = getComputedStyle(tile); return { width: Math.round(rect.width), height: Math.round(rect.height), radius: style.borderRadius, fit: img ? getComputedStyle(img).objectFit : null }; }))()"
  );
  assert.deepEqual(
    [tileMetrics[0].width, tileMetrics[0].height],
    [tileMetrics[1].width, tileMetrics[1].height],
    "tiles share one cropped rounded rectangle: " + JSON.stringify(tileMetrics)
  );
  assert.equal(tileMetrics[0].fit, "cover", "images crop into the tile");
  win.setContentSize(400, 760);
  await wait("innerWidth === 400", "narrow window");
  await wait("(() => { const el = document.querySelector('.composer-image-previews'); return Boolean(el) && el.scrollWidth > el.clientWidth; })()", "strip overflows");
  await evaluate("document.querySelector('.composer-image-previews').dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: 120 }))");
  await wait("document.querySelector('.composer-image-previews').scrollLeft > 0", "wheel scrolls the strip sideways");

  // Removing a tile drops both the reference and its inline token.
  await evaluate("document.querySelector('.composer-image-tile-remove').click()");
  await wait("document.querySelectorAll('.composer-image-tile').length === 1", "tile removed");
  const removed = await evaluate(
    "(() => { const refs = window.probe.draft.fileReferences; const value = window.probe.draft.value;"
    + " return { count: refs.length, tokens: Array.from(value).filter((ch) => ch.charCodeAt(0) >= 0xe000 && ch.charCodeAt(0) <= 0xf8ff).length }; })()"
  );
  assert.equal(removed.count, 1);
  assert.equal(removed.tokens, 1);

  console.log("PASS image annotation");
  clearTimeout(watchdog);
  app.exit(0);
}).catch((error) => { clearTimeout(watchdog); console.error(error); app.exit(1); });
`;

test("composer image preview annotates and injects, and wheel zooms by default", {
  timeout: 90_000,
  skip: process.platform === "linux" && !process.env.DISPLAY ? "Electron requires a display" : false,
}, async () => {
  const root = repositoryRoot();
  const temp = await mkdtemp(join(process.env.PI_SCRATCH_DIR ?? tmpdir(), "pi-image-annotation-"));
  try {
    await build({
      stdin: { contents: fixture, resolveDir: join(root, "apps/desktop/src"), loader: "tsx" },
      bundle: true,
      jsx: "automatic",
      format: "esm",
      outfile: join(temp, "fixture.js"),
      conditions: ["style"],
      loader: { ".woff": "dataurl", ".woff2": "dataurl", ".ttf": "dataurl", ".svg": "dataurl" },
      define: { "process.env.NODE_ENV": '"production"', "import.meta.env.DEV": "false" },
    });
    await writeFile(join(temp, "index.html"), `<!doctype html>
      <meta charset="utf-8">
      <meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:">
      <link rel="stylesheet" href="fixture.css">
      <div id="root"></div><script type="module" src="fixture.js"></script>`);
    await writeFile(join(temp, "main.cjs"), runner);
    const env = { ...process.env };
    delete env.ELECTRON_RUN_AS_NODE;
    const result = await promisify(execFile)(resolveElectronBinary(root).electronBinary, [join(temp, "main.cjs")], {
      env, timeout: 75_000,
    }).catch((error) => error);
    assert.match(result.stdout ?? "", /PASS image annotation/, `${result.stdout ?? ""}\n${result.stderr ?? ""}`);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

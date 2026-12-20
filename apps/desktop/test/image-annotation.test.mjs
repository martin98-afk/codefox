import assert from "node:assert/strict";
import test from "node:test";
import {
  ANNOTATION_COLORS,
  ANNOTATION_COLOR_KEYS,
  ANNOTATION_PEN_WIDTHS,
  annotatedImageName,
  arrowHeadPoints,
  clampAnnotationPoint,
  drawAnnotationMarks,
  extendAnnotationMark,
  isUsableAnnotationMark,
  normalizedAnnotationRect,
  startAnnotationMark,
} from "../src/features/chat/image-annotation/annotation-marks.ts";
import { readFileSync } from "node:fs";

function recordingContext() {
  const calls = [];
  const context = new Proxy({}, {
    get(target, property) {
      if (property in target) return target[property];
      if (["save", "restore", "beginPath", "moveTo", "lineTo", "rect", "stroke", "fillText", "strokeText"].includes(property)) {
        return (...args) => { calls.push({ method: property, args }); };
      }
      return undefined;
    },
    set(target, property, value) {
      target[property] = value;
      calls.push({ property, value });
      return true;
    },
  });
  return { context, calls };
}

test("marks keep image-pixel geometry and drop unusable strokes", () => {
  const start = { x: 4, y: 8 };
  const pen = startAnnotationMark("pen", "#ff453a", 2.5, start);
  assert.deepEqual(pen, { kind: "pen", color: "#ff453a", width: 2.5, points: [start] });
  assert.equal(isUsableAnnotationMark(pen), false);
  const moved = extendAnnotationMark(pen, { x: 10, y: 12 });
  assert.notEqual(moved, pen);
  assert.equal(moved.points.length, 2);
  assert.equal(extendAnnotationMark(moved, { x: 10, y: 12 }), moved);
  assert.equal(isUsableAnnotationMark(moved), true);

  const rect = extendAnnotationMark(startAnnotationMark("rect", "#fff", 5, { x: 10, y: 10 }), { x: 4, y: 6 });
  assert.deepEqual(normalizedAnnotationRect(rect.from, rect.to), { x: 4, y: 6, width: 6, height: 4 });
  assert.equal(isUsableAnnotationMark(rect), true);
  assert.equal(isUsableAnnotationMark({ ...rect, to: rect.from }), false);

  const arrow = extendAnnotationMark(startAnnotationMark("arrow", "#fff", 5, { x: 0, y: 0 }), { x: 6, y: 8 });
  assert.equal(arrow.kind, "arrow");
  assert.equal(isUsableAnnotationMark(arrow), true);
  assert.equal(isUsableAnnotationMark({ ...arrow, to: arrow.from }), false);
  assert.equal(isUsableAnnotationMark({ kind: "text", color: "#fff", x: 0, y: 0, text: "  ", fontSize: 18 }), false);
  assert.equal(isUsableAnnotationMark({ kind: "text", color: "#fff", x: 0, y: 0, text: "note", fontSize: 18 }), true);
});

test("points clamp to the image and arrow heads follow the stroke width", () => {
  assert.deepEqual(clampAnnotationPoint({ x: -3, y: 20 }, 10, 15), { x: 0, y: 15 });
  assert.deepEqual(clampAnnotationPoint({ x: 30, y: 2 }, 10, 15), { x: 10, y: 2 });
  const [left, right] = arrowHeadPoints({ x: 0, y: 0 }, { x: 10, y: 0 }, 1);
  const length = Math.min(5, 4);
  assert.ok(Math.abs(left.x - (10 - Math.cos(0.55) * length)) < 1e-9);
  assert.ok(Math.abs(left.y - Math.sin(0.55) * length) < 1e-9);
  assert.ok(Math.abs(right.y - -Math.sin(0.55) * length) < 1e-9);
});

test("drawing replays every mark kind with its own color and width", () => {
  const marks = [
    { kind: "pen", color: "#ff453a", width: 2.5, points: [{ x: 1, y: 2 }, { x: 3, y: 4 }, { x: 5, y: 6 }] },
    { kind: "rect", color: "#30d158", width: 5, from: { x: 8, y: 9 }, to: { x: 2, y: 3 } },
    { kind: "arrow", color: "#0a84ff", width: 2, from: { x: 0, y: 0 }, to: { x: 12, y: 0 } },
    { kind: "text", color: "#ffd60a", x: 4, y: 6, text: "hi", fontSize: 18 },
  ];
  const { context, calls } = recordingContext();
  drawAnnotationMarks(context, marks);
  assert.equal(calls[0].method, "save");
  assert.equal(calls.at(-1).method, "restore");
  const strokes = calls.filter((call) => call.method === "stroke");
  assert.equal(strokes.length, 3);
  const lineWidths = calls.filter((call) => call.property === "lineWidth").map((call) => call.value);
  assert.deepEqual(lineWidths, [2.5, 5, 2, 1]);
  const rectCalls = calls.filter((call) => call.method === "rect");
  assert.deepEqual(rectCalls[0].args, [2, 3, 6, 6]);
  const textStroke = calls.find((call) => call.method === "strokeText");
  const textFill = calls.find((call) => call.method === "fillText");
  assert.deepEqual(textStroke.args, ["hi", 4, 6]);
  assert.deepEqual(textFill.args, ["hi", 4, 6]);
  assert.match(calls.find((call) => call.property === "font").value, /^700 18px /);
  assert.equal(calls.find((call) => call.property === "textBaseline").value, "top");
  assert.equal(calls.filter((call) => call.property === "strokeStyle").at(-1).value, "#221a1a");
  assert.equal(calls.filter((call) => call.property === "fillStyle").at(-1).value, "#ffd60a");
});

test("annotated images get a safe download name", () => {
  assert.equal(annotatedImageName("/scratch/generated-image-1.png"), "generated-image-1-annotated.png");
  assert.equal(annotatedImageName("C:\\shots\\屏幕 截图.PNG"), "屏幕 截图-annotated.png");
  assert.equal(annotatedImageName(""), "image-annotated.png");
  assert.equal(annotatedImageName(null), "image-annotated.png");
});

test("every shipped catalog carries the annotation copy", () => {
  const locales = ["en", "de", "es", "fr", "ko", "pt-BR", "tr", "zh-CN", "zh-TW"];
  const expected = [
    "toolbar", "annotate", "annotateTooltip", "pen", "rect", "arrow", "text", "pan",
    "colorRed", "colorYellow", "colorGreen", "colorBlue", "colorBlack", "colorWhite",
    "penWidth", "undo", "copy", "finish", "inject", "injectTooltip", "apply", "applyTooltip",
    "textPlaceholder", "textInput", "applyFailed",
  ];
  for (const id of locales) {
    const source = readFileSync(
      new URL(`../../../packages/i18n/src/locales/${id}/index.ts`, import.meta.url),
      "utf8",
    );
    const block = source.match(/imageAnnotation:\s*\{([\s\S]*?)\n\s*\},/);
    assert.ok(block, `${id} is missing chat.imageAnnotation`);
    for (const key of expected) {
      assert.match(block[1], new RegExp(`\\b${key}:`), `${id} is missing ${key}`);
    }
    for (const value of block[1].matchAll(/:\s*"([^"]*)"/g)) {
      assert.ok(value[1].trim(), `${id} has a blank annotation copy`);
    }
  }
  assert.equal(ANNOTATION_COLORS.length, ANNOTATION_COLOR_KEYS.length);
  assert.ok(ANNOTATION_PEN_WIDTHS.length >= 2);
});

test("composer image tiles share one cropped rounded rectangle in a horizontal wheel strip", () => {
  const css = readFileSync(new URL("../src/styles/composer.css", import.meta.url), "utf8");
  const tile = css.match(/\.composer-image-tile \{[^}]*\}/)?.[0] ?? "";
  assert.match(tile, /flex: 0 0 auto/);
  assert.match(tile, /width: \d+px/);
  assert.match(tile, /height: \d+px/);
  assert.match(tile, /border-radius: var\(--radius-lg\)/);
  assert.match(tile, /overflow: hidden/);
  const strip = css.match(/\.composer-image-previews \{[^}]*\}/)?.[0] ?? "";
  assert.match(strip, /flex-wrap: nowrap/);
  assert.match(strip, /overflow-x: auto/);
  assert.match(css, /\.composer-image-tile-open img \{[^}]*width: 100%;[^}]*height: 100%;[^}]*object-fit: cover/);
  const input = readFileSync(
    new URL("../src/features/chat/composer/ComposerInput.tsx", import.meta.url),
    "utf8",
  );
  assert.match(input, /element\.scrollLeft \+= delta/);
  assert.match(input, /element\.addEventListener\("wheel", wheel, \{ passive: false \}\)/);
});

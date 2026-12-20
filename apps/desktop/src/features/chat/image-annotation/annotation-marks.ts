/**
 * Image annotation geometry, drawing, and PNG export.
 *
 * Marks are stored in image pixels so they keep their place across zoom and
 * pan changes and can be replayed onto an exported PNG canvas. The preview
 * overlay draws through the same `drawAnnotationMarks` routine the export
 * uses, so the annotated result matches what the user saw.
 */

export type AnnotationPoint = { x: number; y: number };
export type AnnotationTool = "pen" | "rect" | "arrow" | "text";
export type AnnotationToolMode = AnnotationTool | "pan";

export const ANNOTATION_COLORS = [
  "#ff453a",
  "#ffd60a",
  "#30d158",
  "#0a84ff",
  "#1c1c1e",
  "#ffffff",
] as const;

export const ANNOTATION_COLOR_KEYS = [
  "chat.imageAnnotation.colorRed",
  "chat.imageAnnotation.colorYellow",
  "chat.imageAnnotation.colorGreen",
  "chat.imageAnnotation.colorBlue",
  "chat.imageAnnotation.colorBlack",
  "chat.imageAnnotation.colorWhite",
] as const;

export const ANNOTATION_PEN_WIDTHS = [2.5, 5] as const;

/** Apparent text height in CSS pixels when the note is placed. */
export const ANNOTATION_FONT_PX = 18;
const ANNOTATION_TEXT_OUTLINE = "#221a1a";
const ANNOTATION_FONT_FAMILY =
  'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';

export type AnnotationMark =
  | { kind: "pen"; color: string; width: number; points: AnnotationPoint[] }
  | { kind: "rect"; color: string; width: number; from: AnnotationPoint; to: AnnotationPoint }
  | { kind: "arrow"; color: string; width: number; from: AnnotationPoint; to: AnnotationPoint }
  | { kind: "text"; color: string; x: number; y: number; text: string; fontSize: number };

export function clampAnnotationPoint(
  point: AnnotationPoint,
  width: number,
  height: number,
): AnnotationPoint {
  return {
    x: Math.min(Math.max(0, point.x), Math.max(0, width)),
    y: Math.min(Math.max(0, point.y), Math.max(0, height)),
  };
}

export function normalizedAnnotationRect(
  from: AnnotationPoint,
  to: AnnotationPoint,
): { x: number; y: number; width: number; height: number } {
  return {
    x: Math.min(from.x, to.x),
    y: Math.min(from.y, to.y),
    width: Math.abs(to.x - from.x),
    height: Math.abs(to.y - from.y),
  };
}

/** Both arrow-head wings, matching the annotation reference geometry. */
export function arrowHeadPoints(
  from: AnnotationPoint,
  to: AnnotationPoint,
  strokeWidth: number,
): [AnnotationPoint, AnnotationPoint] {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const angle = Math.atan2(dy, dx);
  const length = Math.min(Math.hypot(dx, dy) / 2, strokeWidth * 4);
  const wing = (offset: number): AnnotationPoint => ({
    x: to.x - Math.cos(angle + offset) * length,
    y: to.y - Math.sin(angle + offset) * length,
  });
  return [wing(-0.55), wing(0.55)];
}

export function startAnnotationMark(
  tool: AnnotationTool,
  color: string,
  strokeWidth: number,
  point: AnnotationPoint,
): AnnotationMark {
  if (tool === "pen") return { kind: "pen", color, width: strokeWidth, points: [point] };
  if (tool === "rect") return { kind: "rect", color, width: strokeWidth, from: point, to: point };
  return { kind: "arrow", color, width: strokeWidth, from: point, to: point };
}

export function extendAnnotationMark(mark: AnnotationMark, point: AnnotationPoint): AnnotationMark {
  if (mark.kind === "pen") {
    const last = mark.points[mark.points.length - 1];
    if (last && last.x === point.x && last.y === point.y) return mark;
    return { ...mark, points: [...mark.points, point] };
  }
  if (mark.kind === "rect" || mark.kind === "arrow") return { ...mark, to: point };
  return mark;
}

export function isUsableAnnotationMark(mark: AnnotationMark): boolean {
  if (mark.kind === "pen") {
    if (mark.points.length < 2) return false;
    const first = mark.points[0];
    return mark.points.some((point) => point.x !== first.x || point.y !== first.y);
  }
  if (mark.kind === "rect") {
    const rect = normalizedAnnotationRect(mark.from, mark.to);
    return rect.width > 0 && rect.height > 0;
  }
  if (mark.kind === "arrow") {
    return mark.from.x !== mark.to.x || mark.from.y !== mark.to.y;
  }
  return mark.text.trim().length > 0;
}

export function annotationTextFont(fontSize: number): string {
  return `700 ${fontSize}px ${ANNOTATION_FONT_FAMILY}`;
}

export function measureAnnotationText(
  text: string,
  fontSize: number,
): { width: number; height: number } {
  if (typeof document === "undefined") return { width: text.length * fontSize, height: fontSize };
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return { width: text.length * fontSize, height: fontSize };
  context.font = annotationTextFont(fontSize);
  return { width: context.measureText(text).width, height: fontSize };
}

export function drawAnnotationMarks(
  context: CanvasRenderingContext2D,
  marks: readonly AnnotationMark[],
): void {
  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";
  for (const mark of marks) {
    if (mark.kind === "pen") {
      if (mark.points.length < 2) continue;
      context.beginPath();
      context.moveTo(mark.points[0].x, mark.points[0].y);
      for (let index = 1; index < mark.points.length; index += 1) {
        context.lineTo(mark.points[index].x, mark.points[index].y);
      }
      context.strokeStyle = mark.color;
      context.lineWidth = mark.width;
      context.stroke();
    } else if (mark.kind === "rect") {
      const rect = normalizedAnnotationRect(mark.from, mark.to);
      context.beginPath();
      context.rect(rect.x, rect.y, rect.width, rect.height);
      context.strokeStyle = mark.color;
      context.lineWidth = mark.width;
      context.stroke();
    } else if (mark.kind === "arrow") {
      const [left, right] = arrowHeadPoints(mark.from, mark.to, mark.width);
      context.beginPath();
      context.moveTo(mark.from.x, mark.from.y);
      context.lineTo(mark.to.x, mark.to.y);
      context.moveTo(left.x, left.y);
      context.lineTo(mark.to.x, mark.to.y);
      context.lineTo(right.x, right.y);
      context.strokeStyle = mark.color;
      context.lineWidth = mark.width;
      context.stroke();
    } else {
      context.font = annotationTextFont(mark.fontSize);
      context.textBaseline = "top";
      context.lineWidth = Math.max(1, mark.fontSize / ANNOTATION_FONT_PX);
      context.strokeStyle = ANNOTATION_TEXT_OUTLINE;
      context.fillStyle = mark.color;
      context.strokeText(mark.text, mark.x, mark.y);
      context.fillText(mark.text, mark.x, mark.y);
    }
  }
  context.restore();
}

export function composeAnnotatedDataUrl(
  image: HTMLImageElement,
  width: number,
  height: number,
  marks: readonly AnnotationMark[],
): string {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas 2d context unavailable");
  context.drawImage(image, 0, 0, width, height);
  drawAnnotationMarks(context, marks);
  return canvas.toDataURL("image/png");
}

/** File name for an injected or replacement annotated image. */
export function annotatedImageName(source?: string | null): string {
  const leaf = (source ?? "").split(/[\\/]/).pop() ?? "";
  const stem = leaf.replace(/\.[^.]+$/, "").trim();
  return `${stem || "image"}-annotated.png`;
}

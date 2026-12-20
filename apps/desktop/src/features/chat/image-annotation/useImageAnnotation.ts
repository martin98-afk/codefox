import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  ANNOTATION_COLORS,
  ANNOTATION_FONT_PX,
  ANNOTATION_PEN_WIDTHS,
  clampAnnotationPoint,
  composeAnnotatedDataUrl,
  drawAnnotationMarks,
  extendAnnotationMark,
  isUsableAnnotationMark,
  measureAnnotationText,
  startAnnotationMark,
  type AnnotationMark,
  type AnnotationPoint,
  type AnnotationTool,
  type AnnotationToolMode,
} from "./annotation-marks";

type PendingText = { point: AnnotationPoint };

/**
 * Owns one image's annotation draft: tools, color, marks, the in-progress
 * stroke, and the text note being typed. Geometry lives in image pixels; the
 * overlay canvas draws in the same routine the PNG export uses.
 */
export function useImageAnnotation({
  width,
  height,
  zoom,
  resetKey,
}: {
  width: number;
  height: number;
  zoom: number;
  resetKey: string;
}) {
  const [editing, setEditingState] = useState(false);
  const [tool, setToolState] = useState<AnnotationToolMode>("pen");
  const [color, setColorState] = useState<string>(ANNOTATION_COLORS[0]);
  const [penWidth, setPenWidthState] = useState<number>(ANNOTATION_PEN_WIDTHS[0]);
  const [marks, setMarksState] = useState<AnnotationMark[]>([]);
  const [pendingText, setPendingTextState] = useState<PendingText | null>(null);
  const [textValue, setTextValueState] = useState("");

  const marksRef = useRef<AnnotationMark[]>([]);
  const draftRef = useRef<AnnotationMark | null>(null);
  const pendingRef = useRef<PendingText | null>(null);
  const textValueRef = useRef("");
  const colorRef = useRef<string>(ANNOTATION_COLORS[0]);
  const penWidthRef = useRef<number>(ANNOTATION_PEN_WIDTHS[0]);
  const toolRef = useRef<AnnotationToolMode>("pen");
  const pointerRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const sizeRef = useRef({ width, height });
  sizeRef.current = { width, height };
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const setMarks = useCallback((next: AnnotationMark[]) => {
    marksRef.current = next;
    setMarksState(next);
  }, []);

  const paintCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const { width: imageWidth, height: imageHeight } = sizeRef.current;
    if (!canvas || imageWidth <= 0 || imageHeight <= 0) return;
    if (canvas.width !== imageWidth) canvas.width = imageWidth;
    if (canvas.height !== imageHeight) canvas.height = imageHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, imageWidth, imageHeight);
    const draft = draftRef.current;
    drawAnnotationMarks(context, draft ? [...marksRef.current, draft] : marksRef.current);
  }, []);

  const schedulePaint = useCallback(() => {
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      paintCanvas();
    });
  }, [paintCanvas]);

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  // A different image starts a fresh annotation draft.
  useLayoutEffect(() => {
    pointerRef.current = null;
    pendingRef.current = null;
    textValueRef.current = "";
    marksRef.current = [];
    draftRef.current = null;
    setEditingState(false);
    setMarksState([]);
    setPendingTextState(null);
    setTextValueState("");
  }, [resetKey]);

  const commitPendingText = useCallback(() => {
    const pending = pendingRef.current;
    if (!pending) return;
    pendingRef.current = null;
    setPendingTextState(null);
    const value = textValueRef.current.trim();
    textValueRef.current = "";
    setTextValueState("");
    if (!value) return;
    const { width: imageWidth, height: imageHeight } = sizeRef.current;
    const fontSize = ANNOTATION_FONT_PX / Math.max(0.01, zoomRef.current);
    const measured = measureAnnotationText(value, fontSize);
    const mark: AnnotationMark = {
      kind: "text",
      color: colorRef.current,
      x: Math.max(0, Math.min(pending.point.x, imageWidth - measured.width)),
      y: Math.max(0, Math.min(pending.point.y, imageHeight - fontSize)),
      text: value,
      fontSize,
    };
    setMarks([...marksRef.current, mark]);
  }, [setMarks]);

  const cancelPendingText = useCallback(() => {
    pendingRef.current = null;
    setPendingTextState(null);
    textValueRef.current = "";
    setTextValueState("");
  }, []);

  const startText = useCallback((point: AnnotationPoint) => {
    if (pendingRef.current) commitPendingText();
    const next = { point };
    pendingRef.current = next;
    setPendingTextState(next);
    textValueRef.current = "";
    setTextValueState("");
  }, [commitPendingText]);

  const setTextValue = useCallback((value: string) => {
    textValueRef.current = value;
    setTextValueState(value);
  }, []);

  const setEditing = useCallback((next: boolean) => {
    commitPendingText();
    if (next) {
      if (toolRef.current === "pan") {
        toolRef.current = "pen";
        setToolState("pen");
      }
    } else {
      pointerRef.current = null;
      draftRef.current = null;
    }
    setEditingState(next);
  }, [commitPendingText]);

  const selectTool = useCallback((next: AnnotationToolMode) => {
    commitPendingText();
    toolRef.current = next;
    setToolState(next);
  }, [commitPendingText]);

  const selectColor = useCallback((next: string) => {
    colorRef.current = next;
    setColorState(next);
  }, []);

  const selectPenWidth = useCallback((next: number) => {
    penWidthRef.current = next;
    setPenWidthState(next);
  }, []);

  const undo = useCallback(() => {
    const current = marksRef.current;
    if (!current.length) return;
    setMarks(current.slice(0, -1));
  }, [setMarks]);

  const drawingTool: AnnotationTool | null = editing && tool !== "pan" ? tool : null;

  const toImagePoint = (event: ReactPointerEvent<HTMLCanvasElement>): AnnotationPoint => {
    const rect = event.currentTarget.getBoundingClientRect();
    const { width: imageWidth, height: imageHeight } = sizeRef.current;
    const scaleX = rect.width > 0 ? imageWidth / rect.width : 1;
    const scaleY = rect.height > 0 ? imageHeight / rect.height : 1;
    return clampAnnotationPoint(
      {
        x: (event.clientX - rect.left) * scaleX,
        y: (event.clientY - rect.top) * scaleY,
      },
      imageWidth,
      imageHeight,
    );
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingTool || event.button !== 0 || !event.isPrimary) return;
    if (sizeRef.current.width <= 0 || sizeRef.current.height <= 0) return;
    event.preventDefault();
    event.stopPropagation();
    const point = toImagePoint(event);
    if (drawingTool === "text") {
      startText(point);
      return;
    }
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic or already released pointers cannot be captured.
    }
    pointerRef.current = event.pointerId;
    const strokeWidth = penWidthRef.current / Math.max(0.01, zoomRef.current);
    draftRef.current = startAnnotationMark(drawingTool, colorRef.current, strokeWidth, point);
    schedulePaint();
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (pointerRef.current !== event.pointerId || !draftRef.current) return;
    const next = extendAnnotationMark(draftRef.current, toImagePoint(event));
    if (next === draftRef.current) return;
    draftRef.current = next;
    schedulePaint();
  };

  const finishStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (pointerRef.current !== event.pointerId) return;
    pointerRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // The capture may already be gone with the pointer.
    }
    const mark = draftRef.current;
    draftRef.current = null;
    if (mark && isUsableAnnotationMark(mark)) {
      setMarks([...marksRef.current, mark]);
    } else {
      paintCanvas();
    }
  };

  const composeDataUrl = useCallback(
    (image: HTMLImageElement) => {
      commitPendingText();
      const { width: imageWidth, height: imageHeight } = sizeRef.current;
      return composeAnnotatedDataUrl(image, imageWidth, imageHeight, marksRef.current);
    },
    [commitPendingText],
  );

  const visible = width > 0 && height > 0 && (editing || marks.length > 0);

  useEffect(() => {
    if (!visible) return;
    paintCanvas();
  }, [marks, width, height, editing, visible, paintCanvas]);

  return {
    editing,
    setEditing,
    tool,
    selectTool,
    color,
    selectColor,
    penWidth,
    selectPenWidth,
    marks,
    hasMarks: marks.length > 0,
    undo,
    pendingText,
    textValue,
    setTextValue,
    startText,
    commitText: commitPendingText,
    cancelText: cancelPendingText,
    visible,
    drawingTool,
    canvasRef,
    onPointerDown,
    onPointerMove,
    onPointerUp: finishStroke,
    onPointerCancel: finishStroke,
    composeDataUrl,
  };
}

export type ImageAnnotationController = ReturnType<typeof useImageAnnotation>;

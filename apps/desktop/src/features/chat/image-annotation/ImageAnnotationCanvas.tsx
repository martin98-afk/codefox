import type { CSSProperties } from "react";
import type { ImageAnnotationController } from "./useImageAnnotation";

/**
 * Overlay canvas laid exactly over the previewed image. Pointer events only
 * reach it while a drawing tool is active, so panning and clicking the image
 * keep their existing behavior outside drawing mode.
 */
export function ImageAnnotationCanvas({
  annotation,
  style,
  className,
}: {
  annotation: ImageAnnotationController;
  style: CSSProperties;
  className?: string;
}) {
  if (!annotation.visible) return null;
  return (
    <canvas
      ref={annotation.canvasRef}
      className={className ? `image-annotation-canvas ${className}` : "image-annotation-canvas"}
      data-drawing={annotation.drawingTool ? "true" : undefined}
      data-tool={annotation.drawingTool ?? undefined}
      style={style}
      onPointerDown={annotation.onPointerDown}
      onPointerMove={annotation.onPointerMove}
      onPointerUp={annotation.onPointerUp}
      onPointerCancel={annotation.onPointerCancel}
      onLostPointerCapture={annotation.onPointerCancel}
    />
  );
}

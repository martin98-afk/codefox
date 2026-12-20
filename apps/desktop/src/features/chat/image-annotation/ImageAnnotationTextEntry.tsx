import { useEffect, useRef, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import type { ImageAnnotationController } from "./useImageAnnotation";

/** Inline note input placed where the text tool clicked. */
export function ImageAnnotationTextEntry({
  annotation,
  left,
  top,
  width,
}: {
  annotation: ImageAnnotationController;
  left: number;
  top: number;
  width: number;
}) {
  const { t } = useTranslation();
  const ref = useRef<HTMLInputElement>(null);
  const open = annotation.pendingText !== null;
  useEffect(() => {
    if (open) ref.current?.focus();
  }, [open]);
  if (!open) return null;
  const style: CSSProperties = { left, top, width };
  return (
    <input
      ref={ref}
      className="image-annotation-text-entry"
      style={style}
      value={annotation.textValue}
      placeholder={t("chat.imageAnnotation.textPlaceholder")}
      aria-label={t("chat.imageAnnotation.textInput")}
      spellCheck={false}
      onChange={(event) => annotation.setTextValue(event.target.value)}
      onPointerDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key === "Enter") {
          event.preventDefault();
          annotation.commitText();
        } else if (event.key === "Escape") {
          event.preventDefault();
          annotation.cancelText();
        }
      }}
      onBlur={() => annotation.commitText()}
    />
  );
}

import { useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Button, TooltipButton } from "../../../components/ui";
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconMove,
  IconPencil,
  IconSquare,
  IconUndo2,
} from "../../../components/icons";
import {
  ANNOTATION_COLORS,
  ANNOTATION_COLOR_KEYS,
  ANNOTATION_PEN_WIDTHS,
  type AnnotationToolMode,
} from "./annotation-marks";
import type { ImageAnnotationController } from "./useImageAnnotation";
import "../../../styles/image-annotation.css";

const TOOL_OPTIONS: ReadonlyArray<{
  mode: AnnotationToolMode;
  tooltipKey: string;
  glyph: ReactNode;
}> = [
  { mode: "pen", tooltipKey: "chat.imageAnnotation.pen", glyph: <IconPencil size={16} /> },
  { mode: "rect", tooltipKey: "chat.imageAnnotation.rect", glyph: <IconSquare size={16} /> },
  { mode: "arrow", tooltipKey: "chat.imageAnnotation.arrow", glyph: <IconArrowUpRight size={16} /> },
  {
    mode: "text",
    tooltipKey: "chat.imageAnnotation.text",
    glyph: <span className="image-annotation-glyph" aria-hidden="true">T</span>,
  },
  { mode: "pan", tooltipKey: "chat.imageAnnotation.pan", glyph: <IconMove size={16} /> },
];

export type ImageAnnotationApplyAction = {
  label: string;
  tooltip: string;
  onApply: () => void;
  busy?: boolean;
};

/**
 * Floating annotation capsule: tools, palette, line widths, undo, copy, and
 * the apply action. Idle mode keeps only annotate/copy/apply visible.
 */
export function ImageAnnotationToolbar({
  annotation,
  apply,
  onCopy,
  status,
  className,
}: {
  annotation: ImageAnnotationController;
  apply?: ImageAnnotationApplyAction;
  onCopy?: () => Promise<boolean>;
  status?: string | null;
  className?: string;
}) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1200);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const copy = async () => {
    if (!onCopy) return;
    if (await onCopy()) setCopied(true);
  };
  const copyButton = onCopy ? (
    <TooltipButton
      type="button"
      tooltip={t("chat.imageAnnotation.copy")}
      className="image-annotation-button"
      onClick={() => void copy()}
    >
      {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
    </TooltipButton>
  ) : null;
  return (
    <div
      className={className ? `image-annotation-bar ${className}` : "image-annotation-bar"}
      role="toolbar"
      aria-label={t("chat.imageAnnotation.toolbar")}
    >
      {annotation.editing ? (
        <>
          <div className="image-annotation-group">
            {TOOL_OPTIONS.map((option) => (
              <TooltipButton
                key={option.mode}
                type="button"
                tooltip={t(option.tooltipKey)}
                className={`image-annotation-button${annotation.tool === option.mode ? " is-active" : ""}`}
                aria-pressed={annotation.tool === option.mode}
                onClick={() => annotation.selectTool(option.mode)}
              >
                {option.glyph}
              </TooltipButton>
            ))}
          </div>
          <span className="image-annotation-separator" aria-hidden="true" />
          <div className="image-annotation-group">
            {ANNOTATION_COLORS.map((value, index) => (
              <TooltipButton
                key={value}
                type="button"
                tooltip={t(ANNOTATION_COLOR_KEYS[index])}
                className={`image-annotation-button${annotation.color === value ? " is-active" : ""}`}
                aria-pressed={annotation.color === value}
                onClick={() => annotation.selectColor(value)}
              >
                <span className="image-annotation-swatch" style={{ background: value }} />
              </TooltipButton>
            ))}
          </div>
          <span className="image-annotation-separator" aria-hidden="true" />
          <div className="image-annotation-group">
            {ANNOTATION_PEN_WIDTHS.map((value) => (
              <TooltipButton
                key={value}
                type="button"
                tooltip={t("chat.imageAnnotation.penWidth", { width: value })}
                className={`image-annotation-button${annotation.penWidth === value ? " is-active" : ""}`}
                aria-pressed={annotation.penWidth === value}
                onClick={() => annotation.selectPenWidth(value)}
              >
                <span
                  className="image-annotation-width-dot"
                  style={{ width: Math.max(4, value * 1.4), height: Math.max(4, value * 1.4) }}
                />
              </TooltipButton>
            ))}
          </div>
          <span className="image-annotation-separator" aria-hidden="true" />
          <TooltipButton
            type="button"
            tooltip={t("chat.imageAnnotation.undo")}
            className="image-annotation-button"
            disabled={!annotation.hasMarks}
            onClick={annotation.undo}
          >
            <IconUndo2 size={16} />
          </TooltipButton>
          {copyButton}
          {apply ? (
            <Button
              type="button"
              size="sm"
              className="image-annotation-button is-text-label is-primary"
              disabled={apply.busy}
              title={apply.tooltip}
              onClick={apply.onApply}
            >
              {t("chat.imageAnnotation.finish")}
            </Button>
          ) : null}
          <Button
            type="button"
            size="sm"
            className="image-annotation-button is-text-label is-ghost"
            onClick={() => annotation.setEditing(false)}
          >
            {t("common.cancel")}
          </Button>
        </>
      ) : (
        <>
          <Button
            type="button"
            size="sm"
            className="image-annotation-button is-text-label is-accent"
            title={t("chat.imageAnnotation.annotateTooltip")}
            onClick={() => annotation.setEditing(true)}
          >
            {t("chat.imageAnnotation.annotate")}
          </Button>
          {copyButton}
          {apply ? (
            <Button
              type="button"
              size="sm"
              className="image-annotation-button is-text-label is-primary"
              disabled={apply.busy}
              title={apply.tooltip}
              onClick={apply.onApply}
            >
              {apply.label}
            </Button>
          ) : null}
        </>
      )}
      {status ? <span className="image-annotation-status" role="status">{status}</span> : null}
    </div>
  );
}

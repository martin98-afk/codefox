import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconChevronLeft, IconChevronRight, IconClose, IconDownload, IconMinus, IconPlus } from "../../../components/icons";
import { useBlockingOverlay } from "../../../lib/blocking-overlay";
import { portalToBody } from "../../../lib/portal-visibility";
import type { ComposerImagePreviewController } from "./hooks/useComposerImagePreview";
import { useImagePreviewPan } from "./hooks/useImagePreviewPan";
import { copyImageDataUrlToClipboard, imageDataUrlToBlob } from "../../../lib/image-clipboard";
import { annotatedImageName } from "../image-annotation/annotation-marks";
import { ImageAnnotationCanvas } from "../image-annotation/ImageAnnotationCanvas";
import { ImageAnnotationTextEntry } from "../image-annotation/ImageAnnotationTextEntry";
import { ImageAnnotationToolbar } from "../image-annotation/ImageAnnotationToolbar";
import { useImageAnnotation } from "../image-annotation/useImageAnnotation";
import { composerImageBridge, useComposerImageInjectionAvailable } from "./image-injection-bridge";
import "../../../styles/composer-image-preview.css";

export function ComposerImagePreview({ controller }: { controller: ComposerImagePreviewController }) {
  return controller.preview ? <ImagePreviewDialog controller={controller} preview={controller.preview} /> : null;
}

function ImagePreviewDialog({ controller, preview }: {
  controller: ComposerImagePreviewController;
  preview: NonNullable<ComposerImagePreviewController["preview"]>;
}) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [size, setSize] = useState<{ src: string; width: number; height: number } | null>(null);
  const [manualZoom, setManualZoom] = useState<{ src: string; value: number } | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const index = preview.images.findIndex((image) => image.id === preview.id);
  const reference = preview.images[index];
  const src = preview.source.src;
  const natural = size?.src === src ? size : null;
  const fit = natural && viewport.width > 0 && viewport.height > 0
    ? Math.min(1, viewport.width / natural.width, viewport.height / natural.height) : 1;
  const zoom = manualZoom && manualZoom.src === src ? manualZoom.value : fit;
  const failed = preview.source.status === "error" || (src != null && failedSrc === src);
  const pan = useImagePreviewPan(preview.id, src, {
    x: natural ? Math.max(0, (viewport.width + natural.width * zoom) / 2 - Math.min(32, natural.width * zoom / 2)) : 0,
    y: natural ? Math.max(0, (viewport.height + natural.height * zoom) / 2 - Math.min(32, natural.height * zoom / 2)) : 0,
  });
  const annotation = useImageAnnotation({
    width: natural?.width ?? 0,
    height: natural?.height ?? 0,
    zoom,
    resetKey: `${preview.id}:${src ?? ""}`,
  });
  const injectAvailable = useComposerImageInjectionAvailable();
  const annotationAvailable = Boolean(src) && !failed && Boolean(natural);
  const [applying, setApplying] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  useEffect(() => {
    setStatus(null);
  }, [preview.id]);
  useBlockingOverlay();

  useEffect(() => {
    const image = imageRef.current;
    if (!src || !image) return;
    let current = true;
    // A thumbnail may already have decoded the same data URL before this
    // element mounts. Decode also covers cached images without a new load event.
    void image.decode().then(() => {
      if (current && image.naturalWidth > 0) setSize({ src, width: image.naturalWidth, height: image.naturalHeight });
    }, () => { if (current) setFailedSrc(src); });
    return () => { current = false; };
  }, [src]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    return () => { dialog.close(); preview.restoreFocus(); };
  }, [preview.restoreFocus]);

  useLayoutEffect(() => {
    const element = viewportRef.current!;
    const resize = () => setViewport({ width: element.clientWidth, height: element.clientHeight });
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (viewport) { viewport.scrollLeft = 0; viewport.scrollTop = 0; }
    setManualZoom(null);
  }, [preview.id, src]);

  const changeZoom = (value: number) => {
    if (src) setManualZoom({ src, value: Math.min(8, Math.max(Math.min(0.1, fit), value)) });
  };
  useEffect(() => {
    const element = viewportRef.current!;
    const wheel = (event: WheelEvent) => {
      if (!src || !natural || event.deltaY === 0) return;
      event.preventDefault();
      event.stopPropagation();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1);
      changeZoom(zoom * Math.exp(-delta / 300));
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [src, natural, zoom, fit, pan.offset.x, pan.offset.y]);

  const move = (direction: number) => {
    if (annotation.editing) return;
    const next = preview.images[index + direction];
    if (next) controller.select(next.id);
  };
  const dismissBackground = (event: React.MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) controller.close();
  };
  const applyAnnotatedImage = async () => {
    const image = imageRef.current;
    if (applying || !src || !natural || !image) return;
    setApplying(true);
    try {
      const dataUrl = annotation.composeDataUrl(image);
      const blob = imageDataUrlToBlob(dataUrl);
      if (!blob) throw new Error("image encoding failed");
      const replaced = await composerImageBridge.replace(preview.id, {
        name: annotatedImageName(reference?.name),
        mimeType: "image/png",
        data: await blob.arrayBuffer(),
      });
      if (!replaced) throw new Error("composer unavailable");
      controller.close();
    } catch {
      setStatus(t("chat.imageAnnotation.applyFailed"));
    } finally {
      setApplying(false);
    }
  };
  const copyAnnotatedImage = async (): Promise<boolean> => {
    const image = imageRef.current;
    if (!src || !natural || !image) return false;
    try {
      await copyImageDataUrlToClipboard(annotation.composeDataUrl(image));
      return true;
    } catch {
      setStatus(t("chat.copyFailed"));
      return false;
    }
  };
  const textEntryWidth = Math.min(220, Math.max(120, viewport.width - 16));
  const imageOrigin = natural && viewport.width > 0 && viewport.height > 0 ? {
    x: viewport.width / 2 + pan.offset.x - (natural.width * zoom) / 2,
    y: viewport.height / 2 + pan.offset.y - (natural.height * zoom) / 2,
  } : null;
  const textEntryPosition = annotation.pendingText && imageOrigin ? {
    left: Math.max(0, Math.min(
      imageOrigin.x + annotation.pendingText.point.x * zoom,
      viewport.width - textEntryWidth,
    )),
    top: Math.max(0, Math.min(
      imageOrigin.y + annotation.pendingText.point.y * zoom,
      viewport.height - 36,
    )),
  } : null;
  return portalToBody(
    <dialog
      ref={dialogRef}
      className="composer-image-preview"
      aria-label={t("chat.imagePreview.title")}
      onCancel={(event) => {
        event.preventDefault();
        if (annotation.pendingText) annotation.cancelText();
        else controller.close();
      }}
      onClick={dismissBackground}
      onKeyDown={(event) => {
        // Keep dialog navigation local; Escape must not abort an agent run.
        event.stopPropagation();
        if (
          annotation.editing && (event.metaKey || event.ctrlKey) &&
          !event.altKey && !event.shiftKey && event.key.toLowerCase() === "z"
        ) {
          event.preventDefault();
          annotation.undo();
          return;
        }
        if (!annotation.editing && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <header className="composer-image-preview-header">
        <span className="composer-image-preview-name">{reference.name}</span>
        {src && !failed ? <a href={src} download={reference.name} aria-label={t("chat.imagePreview.download")} title={t("chat.imagePreview.download")}><IconDownload size={18} /></a> : null}
        <button type="button" autoFocus onClick={controller.close} aria-label={t("common.close")} title={t("common.close")}><IconClose size={20} /></button>
      </header>
      <div className="composer-image-preview-viewport" ref={viewportRef} onClick={dismissBackground} onClickCapture={pan.onClickCapture} onPointerDownCapture={pan.onPointerDownCapture}>
        {failed ? <div className="composer-image-preview-status" role="status">
          <p>{t("chat.imagePreview.error")}</p>
          <button type="button" onClick={() => { setFailedSrc(null); setSize(null); controller.retry(); }}>{t("chat.imagePreview.retry")}</button>
        </div> : src ? <img
          ref={imageRef}
          key={src}
          src={src}
          alt={reference.name}
          draggable={false}
          {...pan.imageHandlers}
          data-dragging={pan.dragging || undefined}
          style={{
            ...(natural ? { width: natural.width * zoom, height: natural.height * zoom } : {}),
            transform: `translate(-50%, -50%) translate(${pan.offset.x}px, ${pan.offset.y}px)`,
          }}
          onLoad={(event) => setSize({ src, width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })}
          onError={() => setFailedSrc(src)}
        /> : <div className="composer-image-preview-status" role="status">{t("common.loading")}</div>}
        {annotationAvailable && natural ? (
          <ImageAnnotationCanvas
            annotation={annotation}
            style={{
              width: natural.width * zoom,
              height: natural.height * zoom,
              transform: `translate(-50%, -50%) translate(${pan.offset.x}px, ${pan.offset.y}px)`,
            }}
          />
        ) : null}
        {annotation.pendingText && textEntryPosition ? (
          <ImageAnnotationTextEntry
            annotation={annotation}
            left={textEntryPosition.left}
            top={textEntryPosition.top}
            width={textEntryWidth}
          />
        ) : null}
      </div>
      <div className="composer-image-preview-dock">
        {annotationAvailable ? (
          <ImageAnnotationToolbar
            annotation={annotation}
            apply={injectAvailable ? {
              label: t("chat.imageAnnotation.apply"),
              tooltip: t("chat.imageAnnotation.applyTooltip"),
              onApply: () => void applyAnnotatedImage(),
              busy: applying,
            } : undefined}
            onCopy={copyAnnotatedImage}
            status={status}
          />
        ) : null}
        <footer className="composer-image-preview-controls">
        {preview.images.length > 1 ? <>
          <button type="button" disabled={index === 0 || annotation.editing} onClick={() => move(-1)} aria-label={t("chat.imagePreview.previous")}><IconChevronLeft size={18} /></button>
          <span role="status">{t("chat.imagePreview.position", { current: index + 1, total: preview.images.length })}</span>
          <button type="button" disabled={index === preview.images.length - 1 || annotation.editing} onClick={() => move(1)} aria-label={t("chat.imagePreview.next")}><IconChevronRight size={18} /></button>
        </> : null}
        <button type="button" disabled={!natural || failed || zoom <= Math.min(0.1, fit)} onClick={() => changeZoom(zoom / 1.25)} aria-label={t("menu.zoomOut")}><IconMinus size={18} /></button>
        <output>{Math.round(zoom * 100)}%</output>
        <button type="button" disabled={!natural || failed || zoom >= 8} onClick={() => changeZoom(zoom * 1.25)} aria-label={t("menu.zoomIn")}><IconPlus size={18} /></button>
        <button type="button" disabled={!natural || failed} onClick={() => { setManualZoom(null); pan.reset(); }}>{t("chat.imagePreview.fit")}</button>
      </footer>
      </div>
    </dialog>,
  );
}

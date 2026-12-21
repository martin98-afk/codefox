import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { portalToBody } from "../lib/portal-visibility";
import { useTranslation } from "react-i18next";
import {
  formatCompactTokenCount,
  type MessageUsage,
  type UiMessage,
} from "@pi-desktop/shared";
import { useAppStore } from "../stores/app-store";
import { formatToolDuration } from "../lib/tool-display";
import { SegmentedControl } from "./ui";
import { UsageDetails } from "../features/chat/context-usage/UsageDetails";
import {
  aggregateToolTokenUsage,
  calculateCacheRate,
  composerContextUsage,
  calculateTokenRate,
  contextComposition,
  contextOccupancyTokens,
  contextUsageView,
  resolveContextUsageDisplay,
  type ContextComposition,
} from "../lib/context-usage";
import {
  placeContextInspector,
  type ContextInspectorPlacement,
} from "../lib/context-inspector-position";
import { useSessionTiming } from "../features/chat/context-usage/useSessionTiming";
import { ContextCostKpis } from "../features/chat/context-usage/ContextCostKpis";

const CONTEXT_RING_RADIUS = 9;
const CONTEXT_RING_CIRCUMFERENCE = 2 * Math.PI * CONTEXT_RING_RADIUS;
/** 24×24 viewBox; the ring renders at 17px and is squeezed to 22px in the composer. */
const CONTEXT_RING_VIEWPORT = 24;
/** Largest radius the water column may occupy: inside the ring stroke (9 - 2.5 / 2), minus a hair. */
const CONTEXT_WATER_INNER_RADIUS = 7.4;
/** Approximate height of the hover card, used to decide above/below. */
const CONTEXT_HOVER_HEIGHT = 232;

/**
 * Cache hit rate of the context request, or `undefined` when the provider
 * reports no cache buckets. `calculateCacheRate` measures hits against the
 * prompt tokens, which is the same ratio the usage popover prints.
 */
function contextCacheRate(usage: MessageUsage): number | undefined {
  if (usage.cacheReadTokens === undefined && usage.cacheWriteTokens === undefined) {
    return undefined;
  }
  return calculateCacheRate(
    usage.inputTokens ?? 0,
    usage.cacheReadTokens ?? 0,
    usage.cacheWriteTokens ?? 0,
  );
}

/**
 * Cache hit rate tiers drive the water colour so the level reads at a glance:
 * high hits fill green, middling amber, poor red. `undefined` keeps the water
 * hidden (no cache buckets reported).
 */
function contextCacheRateLevel(
  rate: number | undefined,
): "high" | "medium" | "low" | undefined {
  if (rate === undefined) return undefined;
  if (rate >= 80) return "high";
  if (rate >= 50) return "medium";
  return "low";
}

export function ContextUsageInspector({
  usage,
  turnUsage,
  contextWindow,
  contextWindowEstimated = false,
  tools,
  responseDurationMs,
  responseOutputTokens,
  responseOutputEstimated = false,
  compactedContextTokens,
}: {
  usage: MessageUsage;
  turnUsage: MessageUsage;
  contextWindow: number;
  contextWindowEstimated?: boolean;
  tools: UiMessage[];
  responseDurationMs?: number;
  responseOutputTokens?: number;
  responseOutputEstimated?: boolean;
  compactedContextTokens?: number;
}) {
  const { t } = useTranslation();
  const panelId = useId();
  const waterClipId = `context-water-${panelId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  // The transcript shows one row per compaction; the inspector adds what those
  // rows cannot — how much of the model context the newest summary occupies.
  const compaction = useAppStore((state) =>
    state.activeSessionId
      ? state.sessionCompactions[state.activeSessionId]?.at(-1)
      : undefined,
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hoverPosition, setHoverPosition] = useState<{
    left: number;
    top: number;
    width: number;
  } | null>(null);
  const [popoverPosition, setPopoverPosition] =
    useState<ContextInspectorPlacement | null>(null);
  const sessionId = useAppStore((state) => state.activeSessionId);
  const session = useAppStore((state) =>
    state.sessions.find((candidate) => candidate.id === state.activeSessionId),
  );
  const sessionMessages = useAppStore((state) => state.messages);
  const sessionHistory = useAppStore((state) =>
    state.activeSessionId
      ? state.sessionHistory[state.activeSessionId]
      : undefined,
  );
  const isSessionRunning = useAppStore((state) =>
    state.activeSessionId
      ? state.runningSessions[state.activeSessionId] ?? state.isRunning
      : false,
  );
  const modelRequestActivity = useAppStore((state) =>
    state.activeSessionId
      ? state.agentStatuses[state.activeSessionId]?.activity
      : undefined,
  );
  const sessionTiming = useSessionTiming({
    enabled: open,
    session,
    sessionId,
    messages: sessionMessages,
    history: sessionHistory,
    isRunning: isSessionRunning,
    modelRequestActivity,
  });
  const context = composerContextUsage({
    usage,
    contextWindow,
    compactedContextTokens,
  });
  // The display preference flips the leading figure only; capacity colors
  // still follow remaining space so the warning state keeps one meaning.
  const usageDisplay = useAppStore((state) =>
    resolveContextUsageDisplay(state.settings?.contextUsageDisplay),
  );
  const display = contextUsageView(context, usageDisplay);
  const turnTotal = contextOccupancyTokens(turnUsage);
  const throughput = calculateTokenRate(
    responseOutputTokens ?? turnUsage.outputTokens,
    responseDurationMs,
    responseOutputEstimated ? undefined : turnUsage,
  );
  const formatTimingValue = (durationMs?: number, percent?: number) => {
    if (sessionTiming.historyStatus === "loading") return t("common.loading");
    if (sessionTiming.historyStatus === "error" || durationMs === undefined) {
      return t("chat.usageTimingUnavailable");
    }
    return `${formatToolDuration(durationMs / 1_000)}${
      percent === undefined ? "" : ` · ${percent}%`
    }`;
  };
  const timingBreakdown = sessionTiming.breakdown;
  const networkRequestValue = formatTimingValue(
    timingBreakdown?.networkRequestMs,
    timingBreakdown?.networkRequestPercent,
  );
  const modelResponseValue = formatTimingValue(
    timingBreakdown?.modelResponseMs,
    timingBreakdown?.modelResponsePercent,
  );
  const toolCallValue = formatTimingValue(
    timingBreakdown?.toolCallMs,
    timingBreakdown?.toolCallPercent,
  );
  const otherTimeValue = formatTimingValue(
    timingBreakdown?.otherMs,
    timingBreakdown?.otherPercent,
  );
  // Only claim a closed 100% split when the loaded span is settled and the
  // rows below carry percentages that close it.
  const timingCovered =
    sessionTiming.historyStatus === "ready" && timingBreakdown?.otherPercent !== undefined;
  const toolRows = aggregateToolTokenUsage(tools);
  const toolTotal = toolRows.reduce(
    (total, row) => total + row.totalTokens,
    0,
  );
  // The ring keeps one accent color in every state: capacity pressure is a
  // popover figure, not a reason to repaint the trigger. The water level in
  // the center carries the cache hit rate instead, coloured by its tier.
  const cacheRate = contextCacheRate(usage);
  const cacheLevel = contextCacheRateLevel(cacheRate);
  const composition = useMemo(
    () => contextComposition(sessionMessages, context.usedTokens),
    [sessionMessages, context.usedTokens],
  );
  const waterRatio = cacheRate === undefined ? 0 : Math.min(1, Math.max(0, cacheRate / 100));
  // The water level is a liquid column anchored to the bottom of the inner
  // circle and clipped to the circle's disc, so a low hit rate is a shallow
  // pool and a high one fills the ring without touching the circular stroke.
  const waterFillHeight = CONTEXT_WATER_INNER_RADIUS * 2 * waterRatio;
  const waterTop = CONTEXT_RING_VIEWPORT / 2 + CONTEXT_WATER_INNER_RADIUS - waterFillHeight;
  // One accessible sentence serves both display modes: the localized `state`
  // phrase carries "remaining"/"used", so the key stays literal for the
  // tooltip contract while `percent`/`count` stay numeric.
  const ariaArguments = {
    percent: display.percent,
    count: formatCompactTokenCount(display.tokens),
    state:
      display.display === "used"
        ? t("chat.usageContextAriaUsed")
        : t("chat.usageContextAriaRemaining"),
  };

  const closeInspector = useCallback(() => {
    setOpen(false);
    setPopoverPosition(null);
  }, []);

  // The panel is click-toggled rather than hover-opened: reading the token
  // breakdown takes long enough that a pointer leaving the trigger should not
  // dismiss it.
  const toggleInspector = useCallback(() => {
    setOpen((previous) => {
      if (previous) setPopoverPosition(null);
      return !previous;
    });
  }, []);

  const updatePopoverPosition = useCallback(() => {
    const trigger = triggerRef.current;
    const popover = popoverRef.current;
    if (!trigger || !popover) return;

    const triggerRect = trigger.getBoundingClientRect();
    const triggerVisible =
      triggerRect.bottom > 0 && triggerRect.top < window.innerHeight;
    if (!triggerVisible) {
      setOpen(false);
      setPopoverPosition(null);
      return;
    }
    const popoverRect = popover.getBoundingClientRect();
    // Clamp against the conversation pane rather than the viewport: the pane
    // ends where the work panel begins, and the panel's native browser/plugin
    // surfaces composite above every renderer layer, so whatever part of the
    // popover crosses that edge is covered whatever z-index it carries (D357).
    const paneRect = trigger.closest(".main-pane")?.getBoundingClientRect();
    const placement = placeContextInspector({
      trigger: {
        left: triggerRect.left,
        top: triggerRect.top,
        bottom: triggerRect.bottom,
      },
      popover: { width: popoverRect.width, height: popoverRect.height },
      pane: paneRect ? { left: paneRect.left, right: paneRect.right } : null,
      viewport: { width: window.innerWidth, height: window.innerHeight },
    });
    if (!placement) {
      setOpen(false);
      setPopoverPosition(null);
      return;
    }

    setPopoverPosition((previous) =>
      previous?.top === placement.top &&
      previous.left === placement.left &&
      previous.maxWidth === placement.maxWidth
        ? previous
        : placement,
    );
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(updatePopoverPosition);
    return () => window.cancelAnimationFrame(frame);
  }, [
    compaction,
    context.usedTokens,
    contextWindow,
    open,
    toolRows.length,
    toolTotal,
    turnTotal,
    throughput,
    updatePopoverPosition,
  ]);

  useEffect(() => {
    if (!open) return;
    const handleViewportChange = () => updatePopoverPosition();
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);
    return () => {
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [open, updatePopoverPosition]);

  useEffect(() => {
    if (!open || !popoverRef.current || typeof ResizeObserver === "undefined") {
      return;
    }
    const observer = new ResizeObserver(updatePopoverPosition);
    observer.observe(popoverRef.current);
    return () => observer.disconnect();
  }, [open, updatePopoverPosition]);

  // Sidebar toggle/resize, work-panel open/resize, and the panel's entrance
  // animation all move the pane's right edge without emitting a window resize
  // or a scroll event (#246). A stale clamp would leave part of the popover
  // under the panel's native surfaces, so the open popover observes the pane
  // and re-runs placement whenever its box changes.
  useEffect(() => {
    if (!open || typeof ResizeObserver === "undefined") return;
    const pane = triggerRef.current?.closest(".main-pane");
    if (!pane) return;
    const observer = new ResizeObserver(updatePopoverPosition);
    observer.observe(pane);
    return () => observer.disconnect();
  }, [open, updatePopoverPosition]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      closeInspector();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeInspector();
      triggerRef.current?.focus();
    };
    window.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeInspector, open]);

  // Hover card placement: fixed coordinates, above the trigger when it fits,
  // clamped to the conversation pane so the work panel never covers it.
  useLayoutEffect(() => {
    if (open || !hovered) return;
    const update = () => {
      const anchor = anchorRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!visible) {
        setHovered(false);
        return;
      }
      const pane = anchor.closest(".main-pane")?.getBoundingClientRect();
      const cardWidth = 300;
      const leftBound = Math.max(0, pane?.left ?? 0) + 12;
      const rightBound =
        Math.min(window.innerWidth, pane?.right ?? window.innerWidth) - 12;
      const width = Math.min(cardWidth, Math.max(0, rightBound - leftBound));
      // A narrow pane can leave no horizontal room at all; the hover card is
      // a convenience, so it stays hidden instead of spilling under the work
      // panel.
      if (width <= 0) {
        setHoverPosition(null);
        return;
      }
      const centred = rect.left + rect.width / 2 - width / 2;
      const left = Math.min(
        Math.max(leftBound, centred),
        Math.max(leftBound, rightBound - width),
      );
      // The composer sits on the pane's bottom edge, so the card opens above
      // the ring whenever the pane can hold it there.
      const below = rect.top - 6 - CONTEXT_HOVER_HEIGHT;
      const top = below >= 8 ? below : rect.bottom + 6;
      setHoverPosition({ left, top, width });
    };
    const frame = window.requestAnimationFrame(update);
    const pane = anchorRef.current?.closest(".main-pane");
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    if (pane) observer?.observe(pane);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [
    context.usedTokens,
    contextWindow,
    hovered,
    open,
    turnTotal,
  ]);

  const popover = open ? (
    <div
      ref={popoverRef}
      className={`context-inspector-popover${popoverPosition ? " is-open" : ""}`}
      id={panelId}
      role="dialog"
      aria-label={t("chat.usageContextLabel")}
      style={
        popoverPosition
          ? {
              top: `${popoverPosition.top}px`,
              left: `${popoverPosition.left}px`,
              maxWidth: `${popoverPosition.maxWidth}px`,
            }
          : undefined
      }
    >
      <div className="context-inspector-heading">
        <strong className="context-inspector-heading-value">
          {display.display === "used"
            ? t("chat.usageContextSpent", {
                count: formatCompactTokenCount(display.tokens),
              })
            : t("chat.usageContextLeft", {
                count: formatCompactTokenCount(display.tokens),
              })}
        </strong>
        <strong className="context-inspector-heading-percent">
          {display.percent}%
        </strong>
      </div>
      <div className="context-inspector-window">
        <span>{t("chat.usageContextWindow")}</span>
        <strong>
          {t("chat.usageContextTokens", {
            used: formatCompactTokenCount(context.usedTokens),
            window: `${contextWindowEstimated ? "≈ " : ""}${formatCompactTokenCount(contextWindow)}`,
          })}
        </strong>
        <span className="context-inspector-window-percent">
          {context.usedPercent}%
        </span>
      </div>
      <div className="context-capacity-track" aria-hidden="true">
        <span style={{ width: `${Math.min(context.usedPercent, 100)}%` }} />
      </div>
      <div className="context-inspector-kpis">
        <div>
          <span>{t("chat.usageTurnTotal")}</span>
          <strong>{formatCompactTokenCount(turnTotal)}</strong>
        </div>
        <div>
          <span>{t("chat.usageThroughputLabel")}</span>
          <strong>
            {throughput === undefined
              ? t("chat.usageThroughputUnavailable")
              : t(
                  responseOutputEstimated
                    ? "chat.usageThroughputEstimated"
                    : "chat.usageThroughput",
                  {
                    count: formatCompactTokenCount(throughput),
                  },
                )}
          </strong>
        </div>
      </div>
      <ContextCostKpis
        open={open}
        sessionId={sessionId ?? undefined}
        turnUsage={turnUsage}
        refreshKey={`${session?.updatedAt ?? ""}:${isSessionRunning}:${turnUsage.totalTokens}:${turnUsage.cost?.total ?? ""}`}
      />
      <ContextStatistics key={sessionId} request={usage} turn={turnUsage} session={sessionTiming.usage}
        loading={sessionTiming.historyStatus === "loading"} />
      {sessionTiming.timing ? (
        <div
          className="context-inspector-summary"
          aria-busy={sessionTiming.historyStatus === "loading"}
        >
          <div className="context-inspector-summary-row">
            <strong>{t("chat.usageSessionTime")}</strong>
            <span className="context-inspector-summary-values">
              {formatToolDuration(sessionTiming.timing.elapsedMs / 1_000)}{timingCovered ? " · 100%" : ""}
            </span>
          </div>
          <div className="context-inspector-summary-row">
            <strong title={t("chat.usageNetworkRequestHelp")}>
              {t("chat.usageNetworkRequest")}
            </strong>
            <span className="context-inspector-summary-values">
              {networkRequestValue}
            </span>
          </div>
          <div className="context-inspector-summary-row">
            <strong title={t("chat.usageModelResponseHelp")}>
              {t("chat.usageModelResponse")}
            </strong>
            <span className="context-inspector-summary-values">
              {modelResponseValue}
            </span>
          </div>
          <div className="context-inspector-summary-row">
            <strong title={t("chat.usageToolCallsHelp")}>
              {t("chat.usageToolCalls")}
            </strong>
            <span className="context-inspector-summary-values">
              {toolCallValue}
            </span>
          </div>
          {timingCovered && timingBreakdown?.otherMs !== undefined ? (
            <div className="context-inspector-summary-row">
              <strong title={t("chat.usageOtherTimeHelp")}>
                {t("chat.usageOtherTime")}
              </strong>
              <span className="context-inspector-summary-values">
                {otherTimeValue}
              </span>
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="context-inspector-summary">
        <div className="context-inspector-summary-row">
          <strong>{t("chat.usageTools")}</strong>
          <span className="context-inspector-summary-values">
            {toolRows.length > 0
              ? t("chat.usageToolsSummary", {
                  count: toolRows.length,
                  calls: tools.length,
                  tokens: formatCompactTokenCount(toolTotal),
                })
              : t("chat.usageNoTools")}
          </span>
        </div>
      </div>
      {compaction ? (
        <div className="context-inspector-compaction">
          <span>
            {t("chat.usageCompaction", { times: compaction.generation })}
          </span>
          <strong title={compaction.summarized && !compaction.fallback && compaction.summary?.trim() ? compaction.summary : undefined}>~{formatCompactTokenCount(compaction.summaryTokens)}</strong>
        </div>
      ) : null}
    </div>
  ) : null;

  return (
    <div
      className="context-inspector"
      data-open={open ? "true" : "false"}
    >
      <span
        ref={anchorRef}
        className="context-inspector-anchor"
      >
        <button
          ref={triggerRef}
          type="button"
          className="context-inspector-trigger"
          aria-label={t("chat.usageContextAria", ariaArguments)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          onClick={toggleInspector}
          onPointerEnter={(event) => {
            if (event.pointerType === "touch") return;
            setHovered(true);
          }}
          onPointerLeave={() => setHovered(false)}
          onPointerCancel={() => setHovered(false)}
        >
          <svg
            className="context-inspector-ring"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={waterClipId}>
                <circle
                  cx={CONTEXT_RING_VIEWPORT / 2}
                  cy={CONTEXT_RING_VIEWPORT / 2}
                  r={CONTEXT_WATER_INNER_RADIUS}
                />
              </clipPath>
            </defs>
            {waterRatio > 0 ? (
              <g clipPath={`url(#${waterClipId})`}>
                <rect
                  className="context-inspector-ring-water"
                  data-level={cacheLevel}
                  x={CONTEXT_RING_VIEWPORT / 2 - CONTEXT_WATER_INNER_RADIUS}
                  y={waterTop}
                  width={CONTEXT_WATER_INNER_RADIUS * 2}
                  height={waterFillHeight}
                />
                {waterRatio < 1 ? (
                  <rect
                    className="context-inspector-ring-waterline"
                    data-level={cacheLevel}
                    x={CONTEXT_RING_VIEWPORT / 2 - CONTEXT_WATER_INNER_RADIUS}
                    y={waterTop}
                    width={CONTEXT_WATER_INNER_RADIUS * 2}
                    height="1.2"
                  />
                ) : null}
              </g>
            ) : null}
            <g className="context-inspector-ring-arcs">
              <circle
                className="context-inspector-ring-track"
                cx="12"
                cy="12"
                r={CONTEXT_RING_RADIUS}
              />
              <circle
                className="context-inspector-ring-progress"
                cx="12"
                cy="12"
                r={CONTEXT_RING_RADIUS}
                strokeDasharray={CONTEXT_RING_CIRCUMFERENCE}
                strokeDashoffset={
                  CONTEXT_RING_CIRCUMFERENCE * (1 - display.ratio)
                }
              />
            </g>
          </svg>
          <span className="context-inspector-ring-value">
            {display.percent}%
          </span>
        </button>
      </span>
      {!open && hovered && hoverPosition && typeof document !== "undefined"
        ? portalToBody(
            <div
              className="context-inspector-hover"
              role="presentation"
              style={{
                top: `${hoverPosition.top}px`,
                left: `${hoverPosition.left}px`,
                width: `${hoverPosition.width}px`,
              }}
            >
              <ContextUsageHoverCard
                cacheRate={cacheRate}
                usedPercent={context.usedPercent}
                usedTokens={context.usedTokens}
                contextWindow={contextWindow}
                contextWindowEstimated={contextWindowEstimated}
                composition={composition}
              />
            </div>,
          )
        : null}
      {popover && typeof document !== "undefined"
        ? portalToBody(popover)
        : null}
    </div>
  );
}

/**
 * Hover-only summary: the context occupancy, its source composition, and the
 * cache hit rate — the figures a reader wants before deciding to open the
 * full inspector. Clicking the trigger remains the only way to reach the
 * detailed panel, so the hover card carries no interactive controls.
 */
function ContextUsageHoverCard({
  cacheRate,
  usedPercent,
  usedTokens,
  contextWindow,
  contextWindowEstimated,
  composition,
}: {
  cacheRate?: number;
  usedPercent: number;
  usedTokens: number;
  contextWindow: number;
  contextWindowEstimated?: boolean;
  composition: ContextComposition;
}) {
  const { t, i18n } = useTranslation();
  const number = new Intl.NumberFormat(i18n.language).format;
  const percentFormatter = new Intl.NumberFormat(i18n.language, {
    style: "percent",
    maximumFractionDigits: cacheRate !== undefined && cacheRate % 1 !== 0 ? 1 : 0,
  });
  const cachePercent = cacheRate === undefined ? undefined : cacheRate / 100;
  const composed = composition.user + composition.assistant + composition.tools + composition.system;
  const rows = [
    { key: "user", label: t("chat.usageContextUserMessages"), tokens: composition.user },
    { key: "assistant", label: t("chat.usageContextAssistantMessages"), tokens: composition.assistant },
    { key: "tools", label: t("chat.usageContextToolResults"), tokens: composition.tools },
    { key: "system", label: t("chat.usageContextSystemTools"), tokens: composition.system },
  ].map((row) => ({
    ...row,
    share: composed > 0 ? Math.round((row.tokens / composed) * 100) : 0,
  }));
  return (
    <div className="context-inspector-hover-body">
      <div className="context-inspector-hover-head">
        <strong>{t("chat.usageContextOccupancy")}</strong>
        <strong className="context-inspector-hover-percent">{usedPercent}%</strong>
      </div>
      <div className="context-inspector-hover-used">
        {t("chat.usageContextUsedOf", {
          used: number(usedTokens),
          window: `${contextWindowEstimated ? "≈ " : ""}${number(contextWindow)}`,
        })}
      </div>
      <div className="context-inspector-hover-bar" aria-hidden="true">
        {rows.map((row) =>
          row.tokens > 0 ? (
            <span key={row.key} data-tone={row.key} style={{ flexGrow: row.tokens }} />
          ) : null,
        )}
      </div>
      <div className="context-inspector-hover-breakdown">
        <div className="context-inspector-hover-breakdown-head">
          <span>{t("chat.usageContextComposition")}</span>
          <span>{t("chat.usageContextShareOfUsed")}</span>
        </div>
        {rows.map((row) => (
          <div key={row.key} className="context-inspector-hover-row">
            <span className="context-inspector-hover-label">
              <i data-tone={row.key} />
              {row.label}
            </span>
            <strong>{number(row.tokens)}</strong>
            <span className="context-inspector-hover-share">{row.share}%</span>
          </div>
        ))}
      </div>
      <div className="context-inspector-hover-footer">
        <span>{t("chat.usageCacheRate")}</span>
        <strong>
          {cachePercent === undefined
            ? t("chat.usageContextHoverNoCache")
            : percentFormatter.format(cachePercent)}
        </strong>
      </div>
    </div>
  );
}

function ContextStatistics({ request, turn, session, loading }: {
  request: MessageUsage;
  turn: MessageUsage;
  session?: MessageUsage;
  loading: boolean;
}) {
  const { t } = useTranslation();
  const [scope, setScope] = useState<"request" | "turn" | "session">("session");
  const selected = { request, turn, session }[scope];
  return (
    <div className="context-statistics">
      <SegmentedControl value={scope} onChange={setScope} label={t("chat.usageProviderUsage")}
        options={[
          { value: "request", label: t("chat.usageLastRequest") },
          { value: "turn", label: t("chat.usageTurn") },
          { value: "session", label: t("chat.usageSession") },
        ]} />
      {selected ? <UsageDetails key={scope} usage={selected} /> : (
        <div role="status" aria-busy={loading}>
          {t(loading ? "common.loading" : "chat.usageTimingUnavailable")}
        </div>
      )}
    </div>
  );
}

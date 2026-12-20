/**
 * Token Usage — renderer entry.
 *
 * Registers one `welcomeTab` on the new-task welcome card ("Usage") and draws
 * the dashboard: 30-day totals, four metrics, and a GitHub-style year heatmap.
 * Every number comes from the plugin's own `tokenUsage.state` call; the plugin
 * process aggregates the rows in the background, the tab polls until ready.
 */
import {
  createElement as h,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const PLUGIN_CALL = "plugin.call";
const METRIC_DAYS = 30;
const HEATMAP_DAYS = 365;
const POLL_MS = 400;
const LEVEL_COLORS = [
  "var(--tu-l1)",
  "var(--tu-l2)",
  "var(--tu-l3)",
  "var(--tu-l4)",
  "var(--tu-l5)",
];
const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const STRINGS = {
  zh: {
    title: "Token 用量",
    refresh: "刷新用量",
    loading: "正在统计 Token 用量…",
    loadingHint: "首次统计需要读取历史回合，稍等片刻",
    failed: "用量统计失败：",
    empty: "暂无 Token 用量记录",
    emptyHint: "用支持 usage 返回的模型对话后，这里会出现输入 / 输出 Token 统计",
    stats: (days, active, sessions) => `过去 ${days} 天 · ${active} 天有活动 · 覆盖 ${sessions} 个会话`,
    total: "总 Token",
    input: "输入 Token",
    output: "输出 Token",
    requests: "请求次数",
    daily: "每日活动",
    year: "过去一年",
    less: "少",
    more: "多",
    tip: (date, total, requests) => `${date} · 总 ${total} · ${requests} 次请求`,
    month: (month) => `${month}月`,
  },
  en: {
    title: "Token usage",
    refresh: "Refresh",
    loading: "Counting token usage…",
    loadingHint: "The first pass reads completed turns; this takes a moment",
    failed: "Usage stats failed: ",
    empty: "No token usage yet",
    emptyHint: "Chat with a model that reports usage and its input / output token counts appear here",
    stats: (days, active, sessions) => `Last ${days} days · ${active} active days · ${sessions} sessions`,
    total: "Total tokens",
    input: "Input tokens",
    output: "Output tokens",
    requests: "Requests",
    daily: "Daily activity",
    year: "Past year",
    less: "Less",
    more: "More",
    tip: (date, total, requests) => `${date} · ${total} total · ${requests} requests`,
    month: (month) => MONTHS_EN[month - 1],
  },
};

const CSS = `
.tu-wrap {
  --tu-empty: color-mix(in srgb, var(--ds-text-primary, #888) 8%, transparent);
  --tu-l1: rgba(43, 125, 233, 0.22);
  --tu-l2: rgba(43, 125, 233, 0.42);
  --tu-l3: rgba(43, 125, 233, 0.64);
  --tu-l4: rgba(33, 105, 215, 0.85);
  --tu-l5: #1450b4;
  color: var(--ds-text-primary, #ededed);
  font-family: inherit;
  padding: 2px 0 4px;
}
.tu-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}
.tu-title {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: var(--text-lg, 16px);
  font-weight: 700;
}
.tu-title-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 0 4px;
  border: 1.5px solid currentColor;
  border-radius: 5px;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: -0.6px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  opacity: 0.85;
}
.tu-refresh {
  appearance: none;
  border: 0;
  background: transparent;
  padding: 2px 6px;
  border-radius: 6px;
  color: var(--ds-accent, #2b7de9);
  font-family: inherit;
  font-size: var(--text-sm-plus, 12.5px);
  cursor: pointer;
  flex-shrink: 0;
}
.tu-refresh:hover:not(:disabled) {
  text-decoration: underline;
}
.tu-refresh:focus-visible {
  outline: 2px solid var(--ds-accent, #2b7de9);
  outline-offset: 1px;
}
.tu-refresh:disabled {
  opacity: 0.55;
  cursor: default;
}
.tu-panel {
  border: 1px solid var(--ds-border-subtle, rgba(128, 128, 128, 0.18));
  border-radius: 12px;
  background: var(--ds-bg-secondary, rgba(128, 128, 128, 0.06));
  padding: 14px 16px 16px;
}
.tu-window {
  margin-bottom: 12px;
  color: var(--ds-text-secondary, #b0b0b0);
  font-size: var(--text-sm-plus, 12.5px);
}
.tu-metrics {
  display: flex;
  gap: 8px;
}
.tu-metric {
  flex: 1 1 0;
  min-width: 0;
}
.tu-metric-label {
  color: var(--ds-text-muted, #8a8a8a);
  font-size: var(--text-xs, 11px);
  white-space: nowrap;
}
.tu-metric-value {
  margin-top: 2px;
  font-size: var(--text-xl, 20px);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.tu-divider {
  height: 1px;
  margin: 14px 0 12px;
  background: var(--ds-border-subtle, rgba(128, 128, 128, 0.18));
}
.tu-heat-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 8px;
}
.tu-heat-title {
  font-size: var(--text-sm-plus, 12.5px);
  font-weight: 600;
}
.tu-heat-range {
  font-size: var(--text-xs, 11px);
  color: var(--ds-text-muted, #8a8a8a);
}
.tu-months {
  display: flex;
  height: 15px;
  overflow: hidden;
}
.tu-month {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  font-size: var(--text-2xs, 11px);
  color: var(--ds-text-muted, #8a8a8a);
}
.tu-grid {
  display: flex;
  gap: 2px;
}
.tu-week {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tu-cell {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 2px;
}
.tu-legend {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 2px;
  margin-top: 8px;
}
.tu-legend-label {
  margin: 0 3px;
  font-size: var(--text-2xs, 11px);
  color: var(--ds-text-muted, #8a8a8a);
}
.tu-legend-cell {
  width: 10px;
  height: 10px;
  aspect-ratio: auto;
}
.tu-tip {
  position: fixed;
  z-index: 9999;
  pointer-events: none;
  transform: translateX(-50%);
  white-space: nowrap;
  padding: 4px 8px;
  border: 1px solid var(--ds-border-default, rgba(128, 128, 128, 0.35));
  border-radius: 6px;
  background: var(--ds-bg-elevated, #1b1b1b);
  color: var(--ds-text-primary, #ededed);
  font-size: var(--text-2xs, 11px);
  line-height: 1.5;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
}
.tu-state {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 16px;
}
.tu-state-title {
  font-size: var(--text-sm-plus, 12.5px);
  font-weight: 600;
  color: var(--ds-text-primary, #ededed);
}
.tu-state-hint {
  font-size: var(--text-xs, 11px);
  color: var(--ds-text-muted, #8a8a8a);
}
`;

/** The `pi` handed to `onLoad`; the tab component calls through it. */
let hostApi = null;

function resolveStrings() {
  const lang = typeof document !== "undefined" ? document.documentElement.lang || "" : "";
  return lang.toLowerCase().startsWith("zh") ? STRINGS.zh : STRINGS.en;
}

function dayKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function compact(value) {
  const n = Math.max(0, Math.round(Number(value) || 0));
  if (n >= 1e9) return trimUnit(n / 1e9) + "B";
  if (n >= 1e6) return trimUnit(n / 1e6) + "M";
  if (n >= 1e3) return trimUnit(n / 1e3) + "K";
  return String(n);
}

function trimUnit(value) {
  const fixed = value.toFixed(1);
  return fixed.endsWith(".0") ? fixed.slice(0, -2) : fixed;
}

function countText(value) {
  return Math.max(0, Math.round(Number(value) || 0)).toLocaleString("en-US");
}

/** Quantile thresholds keep one spike day from flattening the whole year. */
function quantileThresholds(values, levels = 4) {
  const sorted = values.filter((value) => value > 0).sort((a, b) => a - b);
  if (!sorted.length) return [];
  if (sorted.length < 8) {
    const step = Math.max(1, Math.floor(sorted[sorted.length - 1] / levels));
    return Array.from({ length: levels }, (_, index) => step * (index + 1));
  }
  const cuts = [];
  for (let i = 1; i <= levels; i++) {
    const index = Math.min(sorted.length - 1, Math.round((sorted.length * i) / (levels + 1)) - 1);
    cuts.push(sorted[Math.max(0, index)]);
  }
  const out = [];
  for (const cut of cuts) {
    if (!out.length || cut > out[out.length - 1]) out.push(cut);
  }
  return out;
}

function levelOf(value, thresholds) {
  if (value <= 0) return 0;
  for (let i = 0; i < thresholds.length; i++) {
    if (value <= thresholds[i]) return i + 1;
  }
  return thresholds.length + 1;
}

/** Pure view model over the sparse daily rows; exported for tests. */
export function buildView(dailyRows, sessions) {
  const map = new Map();
  for (const row of dailyRows) {
    if (!Array.isArray(row) || typeof row[0] !== "string") continue;
    map.set(row[0], [Number(row[1]) || 0, Number(row[2]) || 0, Number(row[3]) || 0]);
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const summary = { input: 0, output: 0, total: 0, requests: 0, activeDays: 0 };
  for (let offset = 0; offset < METRIC_DAYS; offset++) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const slot = map.get(dayKey(date));
    if (!slot) continue;
    summary.input += slot[0];
    summary.output += slot[1];
    summary.requests += slot[2];
    if (slot[2] > 0) summary.activeDays += 1;
  }
  summary.total = summary.input + summary.output;

  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (HEATMAP_DAYS - 1));
  const gridStart = new Date(start);
  gridStart.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const weeks = [];
  const monthLabels = [];
  let lastMonth = -1;
  const cursor = new Date(gridStart);
  while (cursor <= today) {
    if (cursor.getMonth() !== lastMonth) {
      monthLabels.push([weeks.length, cursor.getMonth() + 1]);
      lastMonth = cursor.getMonth();
    }
    const week = [];
    for (let rowIndex = 0; rowIndex < 7; rowIndex++) {
      const date = new Date(cursor);
      const inRange = date >= start && date <= today;
      const key = dayKey(date);
      const slot = inRange ? map.get(key) : undefined;
      week.push({
        key,
        inRange,
        total: slot ? slot[0] + slot[1] : 0,
        requests: slot ? slot[2] : 0,
      });
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(week);
  }
  const thresholds = quantileThresholds(
    weeks.flat().filter((cell) => cell.inRange).map((cell) => cell.total),
    4,
  );
  return { summary, weeks, monthLabels, thresholds, sessions };
}

function metric(label, value) {
  return h(
    "div",
    { className: "tu-metric", key: label },
    h("div", { className: "tu-metric-label" }, label),
    h("div", { className: "tu-metric-value" }, value),
  );
}

function TokenUsageTab() {
  const strings = resolveStrings();
  const [snapshot, setSnapshot] = useState({ status: "loading" });
  const [refreshing, setRefreshing] = useState(false);
  const [tip, setTip] = useState(null);
  const alive = useRef(true);
  const timer = useRef(0);
  const pollGeneration = useRef(0);

  const startPolling = useCallback(() => {
    const generation = ++pollGeneration.current;
    const step = async () => {
      if (!alive.current || generation !== pollGeneration.current) return;
      try {
        const result = await hostApi.dispatch(PLUGIN_CALL, {
          method: "tokenUsage.state",
          args: {},
        });
        if (!alive.current || generation !== pollGeneration.current) return;
        if (result && result.status === "ready") {
          setSnapshot({ status: "ready", data: result.data });
          setRefreshing(false);
          return;
        }
        if (result && result.status === "error") {
          setRefreshing(false);
          setSnapshot((prev) =>
            prev.data ? prev : { status: "error", message: result.message || "" },
          );
          return;
        }
        setSnapshot((prev) => (prev.data ? prev : { status: "loading" }));
        timer.current = window.setTimeout(() => void step(), POLL_MS);
      } catch (error) {
        if (!alive.current || generation !== pollGeneration.current) return;
        setRefreshing(false);
        setSnapshot((prev) =>
          prev.data ? prev : { status: "error", message: error?.message || String(error) },
        );
      }
    };
    void step();
  }, []);

  useEffect(() => {
    alive.current = true;
    startPolling();
    return () => {
      alive.current = false;
      pollGeneration.current += 1;
      window.clearTimeout(timer.current);
    };
  }, [startPolling]);

  const refresh = useCallback(async () => {
    if (refreshing) return;
    setRefreshing(true);
    setTip(null);
    try {
      await hostApi.dispatch(PLUGIN_CALL, { method: "tokenUsage.refresh", args: {} });
    } catch (error) {
      if (!alive.current) return;
      setRefreshing(false);
      setSnapshot((prev) =>
        prev.data ? prev : { status: "error", message: error?.message || String(error) },
      );
      return;
    }
    if (!alive.current) return;
    window.clearTimeout(timer.current);
    startPolling();
  }, [refreshing, startPolling]);

  const view = useMemo(() => {
    if (!snapshot.data) return null;
    const daily = Array.isArray(snapshot.data.daily) ? snapshot.data.daily : [];
    const hasUsage = daily.some((row) => Array.isArray(row) && Number(row[3]) > 0);
    if (!hasUsage) return { empty: true };
    return buildView(daily, Number(snapshot.data.sessions) || 0);
  }, [snapshot.data]);

  const showTipFromEvent = useCallback((event) => {
    const target = event.target;
    if (!(target && typeof target.closest === "function")) return;
    const cell = target.closest(".tu-cell[data-tip]");
    if (!cell) {
      setTip(null);
      return;
    }
    const text = cell.getAttribute("data-tip");
    if (!text) return;
    const rect = cell.getBoundingClientRect();
    const half = 120;
    const x = Math.max(half + 8, Math.min(rect.left + rect.width / 2, window.innerWidth - half - 8));
    const y = rect.top - 40 >= 8 ? rect.top - 40 : rect.bottom + 8;
    setTip({ x, y, text });
  }, []);

  const clearTip = useCallback(() => setTip(null), []);

  let body;
  if (view && view.empty) {
    body = h(
      "div",
      { className: "tu-panel tu-state" },
      h("div", { className: "tu-state-title" }, strings.empty),
      h("div", { className: "tu-state-hint" }, strings.emptyHint),
    );
  } else if (view) {
    const monthSpans = view.monthLabels.map(([column, month], index) => {
      const next =
        index + 1 < view.monthLabels.length ? view.monthLabels[index + 1][0] : view.weeks.length;
      const grow = Math.max(1, next - column);
      return h(
        "span",
        { key: `${column}-${month}`, className: "tu-month", style: { flex: `${grow} 1 0` } },
        strings.month(month),
      );
    });
    const weekColumns = view.weeks.map((week, weekIndex) =>
      h(
        "div",
        { key: weekIndex, className: "tu-week" },
        week.map((cell) => {
          const level = cell.inRange ? levelOf(cell.total, view.thresholds) : 0;
          const background =
            level === 0
              ? "var(--tu-empty)"
              : LEVEL_COLORS[Math.min(level, LEVEL_COLORS.length) - 1];
          return h("span", {
            key: cell.key,
            className: "tu-cell",
            "data-tip": cell.inRange
              ? strings.tip(cell.key, compact(cell.total), cell.requests)
              : undefined,
            style: { background },
          });
        }),
      ),
    );
    const legendCells = ["var(--tu-empty)", ...LEVEL_COLORS].map((color, index) =>
      h("span", {
        key: index,
        className: "tu-cell tu-legend-cell",
        style: { background: color },
      }),
    );
    body = h(
      "div",
      { className: "tu-panel" },
      h(
        "div",
        { className: "tu-window" },
        strings.stats(METRIC_DAYS, view.summary.activeDays, view.sessions),
      ),
      h(
        "div",
        { className: "tu-metrics" },
        metric(strings.total, compact(view.summary.total)),
        metric(strings.input, compact(view.summary.input)),
        metric(strings.output, compact(view.summary.output)),
        metric(strings.requests, countText(view.summary.requests)),
      ),
      h("div", { className: "tu-divider" }),
      h(
        "div",
        { className: "tu-heat-head" },
        h("span", { className: "tu-heat-title" }, strings.daily),
        h("span", { className: "tu-heat-range" }, strings.year),
      ),
      h(
        "div",
        { className: "tu-heat", onMouseOver: showTipFromEvent, onMouseOut: clearTip },
        h("div", { className: "tu-months" }, monthSpans),
        h("div", { className: "tu-grid" }, weekColumns),
        h(
          "div",
          { className: "tu-legend" },
          h("span", { className: "tu-legend-label" }, strings.less),
          legendCells,
          h("span", { className: "tu-legend-label" }, strings.more),
        ),
      ),
    );
  } else if (snapshot.status === "error") {
    body = h(
      "div",
      { className: "tu-panel tu-state" },
      h("div", { className: "tu-state-hint" }, `${strings.failed}${snapshot.message || ""}`),
    );
  } else {
    body = h(
      "div",
      { className: "tu-panel tu-state" },
      h("div", { className: "tu-state-title" }, strings.loading),
      h("div", { className: "tu-state-hint" }, strings.loadingHint),
    );
  }

  const busy = refreshing || (!snapshot.data && snapshot.status === "loading");
  return h(
    "div",
    { className: "tu-wrap" },
    h(
      "div",
      { className: "tu-head" },
      h(
        "span",
        { className: "tu-title" },
        h("span", { className: "tu-title-icon", "aria-hidden": "true" }, "1234"),
        strings.title,
      ),
      h(
        "button",
        { type: "button", className: "tu-refresh", disabled: busy, onClick: refresh },
        strings.refresh,
      ),
    ),
    body,
    tip
      ? h("div", { className: "tu-tip", style: { left: `${tip.x}px`, top: `${tip.y}px` } }, tip.text)
      : null,
  );
}

export function onLoad(pi) {
  hostApi = pi;
  pi.ui.injectStyle(CSS);
  pi.slots.register({
    slot: "welcomeTab",
    id: "token-usage",
    title: { en: "Usage", "zh-CN": "用量" },
    order: 0,
    component: TokenUsageTab,
  });
}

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
const MODEL_COLORS = ["#378ADD", "#7F77DD", "#1D9E75", "#BA7517", "#888780"];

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
    cacheHit: "缓存命中",
    daily: "每日活动",
    year: "过去一年",
    less: "少",
    more: "多",
    tip: (date, total, requests) => `${date} · 总 ${total} · ${requests} 次请求`,
    month: (month) => `${month}月`,
    trend: "每日趋势",
    trendRange: "近 30 天",
    models: "模型分布",
    byToken: "按 Token",
    totalLabel: "总计",
    unknownModel: "未知模型",
    otherModels: "其他",
    sessionsTop: "会话 Top 5",
    hours: "活跃时段",
    byHour: "按小时",
    untitledSession: "未命名会话",
    noData: "暂无数据",
    hourAxis: ["0 时", "12 时", "23 时"],
    trendTip: (date, input, output, requests) =>
      `${date} · 输入 ${input} · 输出 ${output} · ${requests} 次请求`,
    modelTip: (name, total, pct) => `${name} · ${total} · ${pct}`,
    sessionTip: (title, total) => `${title} · ${total} Token`,
    hourTip: (hour, total) => `${hour}:00 · ${total} Token`,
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
    cacheHit: "Cache hit",
    daily: "Daily activity",
    year: "Past year",
    less: "Less",
    more: "More",
    tip: (date, total, requests) => `${date} · ${total} total · ${requests} requests`,
    month: (month) => MONTHS_EN[month - 1],
    trend: "Daily trend",
    trendRange: "Last 30 days",
    models: "Models",
    byToken: "By tokens",
    totalLabel: "Total",
    unknownModel: "Unknown model",
    otherModels: "Other",
    sessionsTop: "Top sessions",
    hours: "Active hours",
    byHour: "By hour",
    untitledSession: "Untitled session",
    noData: "No data",
    hourAxis: ["0h", "12h", "23h"],
    trendTip: (date, input, output, requests) =>
      `${date} · ${input} in · ${output} out · ${requests} requests`,
    modelTip: (name, total, pct) => `${name} · ${total} · ${pct}`,
    sessionTip: (title, total) => `${title} · ${total} tokens`,
    hourTip: (hour, total) => `${hour}:00 · ${total} tokens`,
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
  --tu-in: #378add;
  --tu-out: #185fa5;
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
.tu-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.tu-card {
  min-width: 0;
  border: 1px solid var(--ds-border-subtle, rgba(128, 128, 128, 0.18));
  border-radius: 12px;
  background: var(--ds-bg-secondary, rgba(128, 128, 128, 0.06));
  padding: 12px 14px;
}
.tu-window {
  margin-bottom: 10px;
  color: var(--ds-text-secondary, #b0b0b0);
  font-size: var(--text-sm-plus, 12.5px);
}
.tu-metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tu-metric {
  flex: 1 1 92px;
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
.tu-row {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 10px;
}
@media (max-width: 560px) {
  .tu-row {
    grid-template-columns: minmax(0, 1fr);
  }
}
.tu-card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.tu-card-title {
  font-size: var(--text-sm-plus, 12.5px);
  font-weight: 600;
}
.tu-card-range {
  color: var(--ds-text-muted, #8a8a8a);
  font-size: var(--text-2xs, 11px);
  white-space: nowrap;
}
.tu-empty-card {
  padding: 16px 4px;
  text-align: center;
  color: var(--ds-text-muted, #8a8a8a);
  font-size: var(--text-xs, 11px);
}
.tu-trend {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 72px;
  margin-top: 10px;
}
.tu-trend-bar {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  min-width: 0;
  border-radius: 2px 2px 0 0;
  overflow: hidden;
}
.tu-bar-out {
  display: block;
  flex: none;
  background: var(--tu-out);
}
.tu-bar-in {
  display: block;
  flex: 1 1 auto;
  background: var(--tu-in);
}
.tu-axis {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  color: var(--ds-text-muted, #8a8a8a);
  font-size: var(--text-2xs, 11px);
}
.tu-keyrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
  color: var(--ds-text-muted, #8a8a8a);
  font-size: var(--text-2xs, 11px);
}
.tu-key {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.tu-key i {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 2px;
}
.tu-donut-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
}
.tu-donut {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 88px;
  height: 88px;
  border-radius: 50%;
}
.tu-donut-hole {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--ds-bg-secondary, #f9f9f9);
}
.tu-donut-hole b {
  font-size: var(--text-base, 13px);
  font-weight: 600;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
.tu-donut-hole span {
  color: var(--ds-text-muted, #8a8a8a);
  font-size: var(--text-2xs, 11px);
}
.tu-models {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.tu-model-row {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  font-size: var(--text-xs, 11px);
}
.tu-model-dot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
}
.tu-model-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tu-model-pct {
  flex: none;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.tu-srow {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 8px;
  font-size: var(--text-xs, 11.5px);
}
.tu-srow span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tu-srow b {
  flex: none;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.tu-track {
  height: 5px;
  margin-top: 4px;
  overflow: hidden;
  border-radius: 3px;
  background: var(--tu-empty);
}
.tu-track i {
  display: block;
  height: 100%;
  border-radius: 3px;
  background: var(--tu-in);
}
.tu-hours {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 46px;
  margin-top: 10px;
}
.tu-hour-bar {
  flex: 1 1 0;
  min-width: 0;
  border-radius: 2px 2px 0 0;
  background: var(--tu-in);
  opacity: 0.9;
}
.tu-months {
  display: flex;
  height: 15px;
  margin-top: 8px;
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

function shortDate(key) {
  const parts = String(key).split("-");
  return parts.length === 3 ? `${Number(parts[1])}/${Number(parts[2])}` : key;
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
const MODEL_SLICES = 4;

/** Fold the main-process model rows into legend slices; overflow becomes 其他. */
function modelSlices(rows) {
  const list = [];
  for (const row of Array.isArray(rows) ? rows : []) {
    if (!Array.isArray(row)) continue;
    const input = Math.max(0, Number(row[1]) || 0);
    const output = Math.max(0, Number(row[2]) || 0);
    const total = input + output;
    if (total <= 0) continue;
    list.push({
      name: typeof row[0] === "string" ? row[0] : "",
      total,
      other: false,
    });
  }
  list.sort((a, b) => b.total - a.total);
  if (list.length <= MODEL_SLICES) return list;
  const head = list.slice(0, MODEL_SLICES - 1);
  const rest = list.slice(MODEL_SLICES - 1).reduce((sum, item) => sum + item.total, 0);
  head.push({ name: "", total: rest, other: true });
  return head;
}

function sessionSlices(rows) {
  const list = [];
  for (const row of Array.isArray(rows) ? rows : []) {
    if (!Array.isArray(row)) continue;
    const total = Math.max(0, Number(row[2]) || 0);
    if (total <= 0) continue;
    list.push({
      id: typeof row[0] === "string" ? row[0] : "",
      title: typeof row[1] === "string" ? row[1] : "",
      total,
    });
  }
  list.sort((a, b) => b.total - a.total);
  return list.slice(0, 5);
}

function normalizeHours(raw) {
  const hours = new Array(24).fill(0);
  if (!Array.isArray(raw)) return hours;
  for (let hour = 0; hour < 24; hour++) hours[hour] = Math.max(0, Number(raw[hour]) || 0);
  return hours;
}

/** Cache reads against everything that went into the prompt (sum as reported). */
function cacheSummary(raw, input) {
  const read = Math.max(0, Number(raw && raw.read) || 0);
  const write = Math.max(0, Number(raw && raw.write) || 0);
  const reasoning = Math.max(0, Number(raw && raw.reasoning) || 0);
  const denominator = read + input;
  return { read, write, reasoning, rate: denominator > 0 ? read / denominator : null };
}

/** Pure view model over the sparse daily rows; exported for tests. */
export function buildView(dailyRows, sessions, extras = {}) {
  const map = new Map();
  for (const row of dailyRows) {
    if (!Array.isArray(row) || typeof row[0] !== "string") continue;
    map.set(row[0], [Number(row[1]) || 0, Number(row[2]) || 0, Number(row[3]) || 0]);
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const summary = { input: 0, output: 0, total: 0, requests: 0, activeDays: 0 };
  const trend = [];
  for (let offset = METRIC_DAYS - 1; offset >= 0; offset--) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const key = dayKey(date);
    const slot = map.get(key);
    const input = slot ? slot[0] : 0;
    const output = slot ? slot[1] : 0;
    const requests = slot ? slot[2] : 0;
    summary.input += input;
    summary.output += output;
    summary.requests += requests;
    if (requests > 0) summary.activeDays += 1;
    trend.push({ key, input, output, total: input + output, requests });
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
  return {
    summary,
    weeks,
    monthLabels,
    thresholds,
    sessions,
    trend,
    models: modelSlices(extras.models),
    topSessions: sessionSlices(extras.sessionTop),
    hours: normalizeHours(extras.hours),
    cache: cacheSummary(extras.cache, summary.input),
  };
}

function metric(label, value) {
  return h(
    "div",
    { className: "tu-metric", key: label },
    h("div", { className: "tu-metric-label" }, label),
    h("div", { className: "tu-metric-value" }, value),
  );
}

/**
 * Which dashboard rows fit the current viewport: the totals and the year
 * heatmap always stay, the two chart rows come back as height allows.
 */
export function pickDashboardTier(availableHeight) {
  if (availableHeight === null || availableHeight === undefined) return "core";
  if (availableHeight >= 680) return "full";
  if (availableHeight >= 490) return "medium";
  if (availableHeight >= 330) return "core";
  return "minimal";
}

function TokenUsageTab() {
  const strings = resolveStrings();
  const [snapshot, setSnapshot] = useState({ status: "loading" });
  const [refreshing, setRefreshing] = useState(false);
  const [tip, setTip] = useState(null);
  const alive = useRef(true);
  const timer = useRef(0);
  const pollGeneration = useRef(0);
  const rootRef = useRef(null);
  const [availableHeight, setAvailableHeight] = useState(null);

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

  // The welcome card gets the scroll viewport minus the stack padding; when
  // the window is too short for every row the tier drops the extra charts.
  useEffect(() => {
    const root = rootRef.current;
    console.warn("TU_DEBUG effect", !!root, root && typeof root.closest);
    const scroller = root && typeof root.closest === "function" ? root.closest(".home-scroll") : null;
    console.warn("TU_DEBUG scroller", !!scroller, scroller && scroller.clientHeight);
    if (!scroller) return;
    const measure = () => {
      window.__tuRoCount = (window.__tuRoCount || 0) + 1;
      console.warn("TU_DEBUG measure", scroller.clientHeight);
      setAvailableHeight(Math.max(0, Math.round(scroller.clientHeight - 52)));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    window.__tuObs = (window.__tuObs || []).concat(observer);
    window.__tuScroller = scroller;
    return () => observer.disconnect();
  }, []);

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
    return buildView(daily, Number(snapshot.data.sessions) || 0, {
      models: snapshot.data.models,
      sessionTop: snapshot.data.sessionTop,
      hours: snapshot.data.hours,
      cache: snapshot.data.cache,
    });
  }, [snapshot.data]);

  const showTipFromEvent = useCallback((event) => {
    const target = event.target;
    if (!(target && typeof target.closest === "function")) return;
    const cell = target.closest("[data-tip]");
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
  const tier = pickDashboardTier(availableHeight);

  let body;
  if (view && view.empty) {
    body = h(
      "div",
      { className: "tu-card tu-state" },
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

    const trendMax = Math.max(1, ...view.trend.map((day) => day.total));
    const trendBars = view.trend.map((day) => {
      const height = Math.round((day.total / trendMax) * 100);
      const outShare = day.total > 0 ? Math.round((day.output / day.total) * 100) : 0;
      return h(
        "span",
        {
          key: day.key,
          className: "tu-trend-bar",
          "data-tip":
            day.total > 0
              ? strings.trendTip(
                  shortDate(day.key),
                  compact(day.input),
                  compact(day.output),
                  day.requests,
                )
              : undefined,
          style: { height: `${height}%` },
        },
        h("span", { className: "tu-bar-out", style: { height: `${outShare}%` } }),
        h("span", { className: "tu-bar-in" }),
      );
    });
    const trendCard = h(
      "section",
      { className: "tu-card", key: "trend" },
      h(
        "div",
        { className: "tu-card-head" },
        h("span", { className: "tu-card-title" }, strings.trend),
        h("span", { className: "tu-card-range" }, strings.trendRange),
      ),
      h("div", { className: "tu-trend" }, trendBars),
      h(
        "div",
        { className: "tu-axis" },
        h("span", null, shortDate(view.trend[0].key)),
        h("span", null, shortDate(view.trend[Math.floor(view.trend.length / 2)].key)),
        h("span", null, shortDate(view.trend[view.trend.length - 1].key)),
      ),
      h(
        "div",
        { className: "tu-keyrow" },
        h(
          "span",
          { className: "tu-key" },
          h("i", { style: { background: "var(--tu-in)" } }),
          strings.input,
        ),
        h(
          "span",
          { className: "tu-key" },
          h("i", { style: { background: "var(--tu-out)" } }),
          strings.output,
        ),
      ),
    );

    const modelTotal = view.models.reduce((sum, model) => sum + model.total, 0);
    let modelAccum = 0;
    let modelPctAccum = 0;
    const modelStops = [];
    const modelRows = view.models.map((model, index) => {
      const color = MODEL_COLORS[index % MODEL_COLORS.length];
      const share = modelTotal > 0 ? model.total / modelTotal : 0;
      const from = modelAccum;
      modelAccum += share;
      modelStops.push(`${color} ${(from * 100).toFixed(2)}% ${(modelAccum * 100).toFixed(2)}%`);
      const name = model.other ? strings.otherModels : model.name || strings.unknownModel;
      const pctValue = Math.round(modelAccum * 100) - modelPctAccum;
      modelPctAccum += pctValue;
      const pct = `${pctValue}%`;
      return h(
        "div",
        {
          key: index,
          className: "tu-model-row",
          "data-tip": strings.modelTip(name, compact(model.total), pct),
        },
        h("i", { className: "tu-model-dot", style: { background: color } }),
        h("span", { className: "tu-model-name" }, name),
        h("b", { className: "tu-model-pct" }, pct),
      );
    });
    const modelsCard = h(
      "section",
      { className: "tu-card", key: "models" },
      h(
        "div",
        { className: "tu-card-head" },
        h("span", { className: "tu-card-title" }, strings.models),
        h("span", { className: "tu-card-range" }, strings.byToken),
      ),
      view.models.length === 0
        ? h("div", { className: "tu-empty-card" }, strings.noData)
        : h(
            "div",
            { className: "tu-donut-row" },
            h(
              "div",
              {
                className: "tu-donut",
                style: { background: `conic-gradient(${modelStops.join(", ")})` },
              },
              h(
                "div",
                { className: "tu-donut-hole" },
                h("b", null, compact(modelTotal)),
                h("span", null, strings.totalLabel),
              ),
            ),
            h("div", { className: "tu-models" }, modelRows),
          ),
    );

    const sessionMax = Math.max(1, ...view.topSessions.map((session) => session.total));
    const sessionRows = [];
    view.topSessions.forEach((session, index) => {
      const title = session.title || strings.untitledSession;
      sessionRows.push(
        h(
          "div",
          {
            key: `${index}-label`,
            className: "tu-srow",
            "data-tip": strings.sessionTip(title, compact(session.total)),
          },
          h("span", null, title),
          h("b", null, compact(session.total)),
        ),
        h(
          "div",
          { key: `${index}-track`, className: "tu-track" },
          h("i", { style: { width: `${Math.round((session.total / sessionMax) * 100)}%` } }),
        ),
      );
    });
    const sessionsCard = h(
      "section",
      { className: "tu-card", key: "sessions" },
      h(
        "div",
        { className: "tu-card-head" },
        h("span", { className: "tu-card-title" }, strings.sessionsTop),
        h("span", { className: "tu-card-range" }, strings.trendRange),
      ),
      view.topSessions.length === 0
        ? h("div", { className: "tu-empty-card" }, strings.noData)
        : h("div", null, sessionRows),
    );

    const hourMax = Math.max(1, ...view.hours);
    const hourBars = view.hours.map((value, hour) =>
      h("span", {
        key: hour,
        className: "tu-hour-bar",
        "data-tip": value > 0 ? strings.hourTip(hour, compact(value)) : undefined,
        style: {
          height: value > 0 ? `${Math.max(3, Math.round((value / hourMax) * 100))}%` : "0%",
        },
      }),
    );
    const hoursCard = h(
      "section",
      { className: "tu-card", key: "hours" },
      h(
        "div",
        { className: "tu-card-head" },
        h("span", { className: "tu-card-title" }, strings.hours),
        h("span", { className: "tu-card-range" }, strings.byHour),
      ),
      h("div", { className: "tu-hours" }, hourBars),
      h(
        "div",
        { className: "tu-axis" },
        h("span", null, strings.hourAxis[0]),
        h("span", null, strings.hourAxis[1]),
        h("span", null, strings.hourAxis[2]),
      ),
    );

    const heatCard = h(
      "section",
      { className: "tu-card", key: "heat" },
      h(
        "div",
        { className: "tu-card-head" },
        h("span", { className: "tu-card-title" }, strings.daily),
        h("span", { className: "tu-card-range" }, strings.year),
      ),
      h("div", { className: "tu-months" }, monthSpans),
      h("div", { className: "tu-grid" }, weekColumns),
      h(
        "div",
        { className: "tu-legend" },
        h("span", { className: "tu-legend-label" }, strings.less),
        legendCells,
        h("span", { className: "tu-legend-label" }, strings.more),
      ),
    );

    body = h(
      "div",
      { className: "tu-cards", onMouseOver: showTipFromEvent, onMouseOut: clearTip },
      h(
        "section",
        { className: "tu-card", key: "overview" },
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
          metric(
            strings.cacheHit,
            view.cache.rate === null ? "—" : `${Math.round(view.cache.rate * 100)}%`,
          ),
        ),
      ),
      tier === "minimal" ? null : heatCard,
      tier === "medium" || tier === "full"
        ? h("div", { className: "tu-row", key: "charts" }, trendCard, modelsCard)
        : null,
      tier === "full"
        ? h("div", { className: "tu-row", key: "activity" }, sessionsCard, hoursCard)
        : null,
    );
  } else if (snapshot.status === "error") {
    body = h(
      "div",
      { className: "tu-card tu-state" },
      h("div", { className: "tu-state-hint" }, `${strings.failed}${snapshot.message || ""}`),
    );
  } else {
    body = h(
      "div",
      { className: "tu-card tu-state" },
      h("div", { className: "tu-state-title" }, strings.loading),
      h("div", { className: "tu-state-hint" }, strings.loadingHint),
    );
  }

  const busy = refreshing || (!snapshot.data && snapshot.status === "loading");
  return h(
    "div",
    { className: "tu-wrap", ref: rootRef },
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

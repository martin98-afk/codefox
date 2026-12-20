/**
 * Token Usage — bundled first-party plugin.
 *
 * Feeds the welcome-card "Usage" tab: aggregates completed-turn usage
 * (`pi.usage.listTurns`) into sparse daily rows for the last year. The
 * renderer polls `tokenUsage.state`, so collection runs in the background and
 * never spends the renderer-call budget on paging the ledger.
 *
 * Counting rules (same as the user-approved DriFox dashboard): each turn's
 * input and output tokens are summed as reported, total = input + output,
 * requests = one per completed turn, sessions = distinct sessions seen in the
 * window.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const WINDOW_DAYS = 365;
const PAGE_LIMIT = 500;
const MAX_PAGES = 400;
const CACHE_TTL_MS = 60_000;

/** @type {{ loadedAt: number; data: object } | null} */
let cache = null;
/** @type {string | null} */
let failure = null;
/** @type {Promise<void> | null} */
let loading = null;
let pendingRefresh = false;

function startOfLocalDay(ms) {
  const date = new Date(ms);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

function localDateKey(ms) {
  const date = new Date(ms);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function count(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? Math.round(number) : 0;
}

function aggregateTurns(turns, daily, sessions) {
  for (const turn of turns) {
    if (!turn || typeof turn !== "object" || !Number.isFinite(turn.endedAt)) continue;
    const key = localDateKey(turn.endedAt);
    let slot = daily.get(key);
    if (!slot) {
      slot = [0, 0, 0];
      daily.set(key, slot);
    }
    slot[0] += count(turn.inputTokens);
    slot[1] += count(turn.outputTokens);
    slot[2] += 1;
    if (typeof turn.sessionId === "string" && turn.sessionId) sessions.add(turn.sessionId);
  }
}

/** Page through the host's read-only usage ledger for the trailing year. */
async function collect() {
  const toMs = Date.now();
  const fromMs = startOfLocalDay(toMs - (WINDOW_DAYS - 1) * DAY_MS);
  const daily = new Map();
  const sessions = new Set();
  let cursor;
  for (let page = 0; page < MAX_PAGES; page++) {
    const input = { fromMs, toMs, limit: PAGE_LIMIT };
    if (cursor) input.cursor = cursor;
    const result = await pi.usage.listTurns(input);
    const turns = Array.isArray(result?.turns) ? result.turns : [];
    aggregateTurns(turns, daily, sessions);
    const next = typeof result?.nextCursor === "string" ? result.nextCursor : null;
    if (!next || next === cursor) break;
    cursor = next;
  }
  const rows = [...daily.keys()]
    .sort()
    .map((date) => [date, ...daily.get(date)]);
  return {
    daily: rows,
    sessions: sessions.size,
    fromMs,
    toMs,
    generatedAt: Date.now(),
  };
}

function errorMessage(error) {
  if (error && typeof error.message === "string" && error.message) return error.message;
  return String(error);
}

function start() {
  if (loading) return;
  loading = (async () => {
    try {
      const data = await collect();
      cache = { loadedAt: Date.now(), data };
      failure = null;
    } catch (error) {
      failure = errorMessage(error);
    } finally {
      loading = null;
      if (pendingRefresh) {
        pendingRefresh = false;
        cache = null;
        start();
      }
    }
  })();
}

function state() {
  if (cache) {
    if (Date.now() - cache.loadedAt >= CACHE_TTL_MS && !loading) {
      pendingRefresh = false;
      start();
    }
    return { status: "ready", data: cache.data };
  }
  if (failure) return { status: "error", message: failure };
  if (!loading) start();
  return { status: "loading" };
}

function refresh() {
  cache = null;
  failure = null;
  if (loading) pendingRefresh = true;
  else start();
  return { status: "loading" };
}

export async function onRendererCall(method) {
  switch (method) {
    case "tokenUsage.state":
      return state();
    case "tokenUsage.refresh":
      return refresh();
    default: {
      const error = new Error(`unknown renderer method: ${method}`);
      error.code = "TOKEN_USAGE_UNKNOWN_METHOD";
      throw error;
    }
  }
}

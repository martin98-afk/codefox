/**
 * Provider Usage — bundled first-party plugin.
 *
 * OpenCode Go coding-plan usage (ported from DriFox system-providers
 * opencode.py): GET https://opencode.ai/zen/go/v1/usage with the provider's
 * API key as a Bearer token. Accepts both known response layouts:
 *   { usage: { rolling, weekly, monthly } }  (each { percent, resetsAt })
 *   { rollingUsage, weeklyUsage, monthlyUsage }  ({ usagePercent, resetInSec })
 */

const OPENCODE_GO_USAGE_URL = "https://opencode.ai/zen/go/v1/usage";
const REQUEST_TIMEOUT_MS = 10_000;

function finiteNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  return value;
}

function resetsAtToSec(iso, now) {
  if (typeof iso !== "string" || !iso.trim()) return null;
  const stamp = Date.parse(iso);
  if (!Number.isFinite(stamp)) return null;
  return Math.floor((stamp - now) / 1000);
}

function parseWindow(block, now) {
  if (!block || typeof block !== "object" || Array.isArray(block)) return null;
  const percent = finiteNumber(block.percent) ?? finiteNumber(block.usagePercent);
  if (percent === null) return null;
  const resetSec =
    finiteNumber(block.resetInSec) ?? resetsAtToSec(block.resetsAt, now);
  if (resetSec === null) return null;
  return {
    percent: Math.min(100, Math.max(0, percent)),
    resetSec: Math.max(0, Math.floor(resetSec)),
  };
}

/** Parse either known OpenCode usage response layout into three quota windows. */
export function parseOpenCodeUsage(data, now = Date.now()) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const usage =
    data.usage && typeof data.usage === "object" && !Array.isArray(data.usage)
      ? data.usage
      : data;
  const fields = [
    ["rolling", "rolling", "rollingUsage"],
    ["weekly", "weekly", "weeklyUsage"],
    ["monthly", "monthly", "monthlyUsage"],
  ];
  const result = { rolling: null, weekly: null, monthly: null };
  for (const [key, plain, alternate] of fields) {
    for (const field of [plain, alternate]) {
      const parsed = parseWindow(usage[field], now);
      if (parsed) {
        result[key] = parsed;
        break;
      }
    }
  }
  if (!result.rolling && !result.weekly && !result.monthly) return null;
  return result;
}

async function fetchOpenCodeGoUsage(apiKey) {
  let response;
  try {
    response = await pi.net.fetch({
      url: OPENCODE_GO_USAGE_URL,
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
        "User-Agent": "CodeFox/0.1.0",
      },
      timeoutMs: REQUEST_TIMEOUT_MS,
      responseType: "text",
    });
  } catch {
    return null;
  }
  if (!response || typeof response.status !== "number") return null;
  if (response.status === 401 || response.status === 403) return null;
  if (response.status < 200 || response.status >= 300) return null;
  let data;
  try {
    data = JSON.parse(String(response.bodyText ?? ""));
  } catch {
    return null;
  }
  return parseOpenCodeUsage(data);
}

/** Coding-plan usage fetcher for matched `contributes.providerUsage` scopes. */
export async function onProviderUsage(request) {
  const provider = request?.provider ?? {};
  const baseUrl = String(provider.baseUrl ?? "").toLowerCase();
  const vendorKey = String(provider.vendorKey ?? "").toLowerCase();
  const isOpenCodeGo =
    vendorKey === "opencode-go" ||
    baseUrl.startsWith("https://opencode.ai/zen/go") ||
    baseUrl.startsWith("https://opencode.ai/inference/go");
  if (!isOpenCodeGo) return null;
  const apiKey = String(request?.apiKey ?? "").trim();
  if (!apiKey) return null;
  return await fetchOpenCodeGoUsage(apiKey);
}

// ── 账户余额查询（参考 DriFox 的 balance_fetcher） ─────────────────────

const DEEPSEEK_BALANCE_URL = "https://api.deepseek.com/user/balance";
const SILICONFLOW_BALANCE_URL = "https://api.siliconflow.cn/v1/user/info";
const CODEBUDDY_USER_RESOURCE_URL =
  "https://copilot.tencent.com/v2/billing/meter/get-user-resource";
const CODEBUDDY_HEADERS = {
  "X-Domain": "copilot.tencent.com",
  "X-Product": "SaaS",
  "X-Product-Code": "codebuddy",
  "User-Agent": "CodeBuddyIDE/1.106.1",
  "Content-Type": "application/json",
  // 网关要求 /v2/plugin/* 路由走顶层导航；Chromium net.fetch 默认发
  // sec-fetch-mode: no-cors，会被 400 拒绝。
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Site": "none",
  "Sec-Fetch-User": "?1",
};

/** 按 DriFox 的层级顺序提取余额字段：balance_infos[0][key] → data[key] → [key]。 */
export function extractBalanceValue(data, key) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const infos = data.balance_infos;
  if (Array.isArray(infos) && infos.length > 0 && infos[0] && typeof infos[0] === "object") {
    const value = infos[0][key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  const sub = data.data;
  if (sub && typeof sub === "object" && !Array.isArray(sub)) {
    const value = sub[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  const value = data[key];
  if (value !== undefined && value !== null && value !== "") return value;
  return null;
}

async function fetchBearerBalance(url, apiKey, balanceKey, currency) {
  let response;
  try {
    response = await pi.net.fetch({
      url,
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
        "User-Agent": "CodeFox/0.1.0",
      },
      timeoutMs: REQUEST_TIMEOUT_MS,
      responseType: "text",
    });
  } catch {
    return { hide: true };
  }
  if (!response || typeof response.status !== "number") return { hide: true };
  if (response.status === 401 || response.status === 403) {
    return { hide: true, tooltip: "余额查询失败：API 密钥无效" };
  }
  if (response.status < 200 || response.status >= 300) {
    return { hide: true, tooltip: `余额查询失败 (HTTP ${response.status})` };
  }
  let data;
  try {
    data = JSON.parse(String(response.bodyText ?? ""));
  } catch {
    return { hide: true, tooltip: "余额查询异常：响应不是 JSON" };
  }
  const raw = extractBalanceValue(data, balanceKey);
  const balance = typeof raw === "number" ? raw : Number.parseFloat(String(raw ?? ""));
  if (!Number.isFinite(balance)) return { hide: true };
  return { balance, currency };
}

function codeBuddyTimestamp(now) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

async function fetchCodeBuddyBalance(accessToken) {
  let response;
  try {
    response = await pi.net.fetch({
      url: CODEBUDDY_USER_RESOURCE_URL,
      method: "POST",
      headers: { ...CODEBUDDY_HEADERS, Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({
        PageNumber: 1,
        PageSize: 100,
        ProductCode: "p_tcaca",
        Status: [0, 3],
        PackageStartTimeRangeBegin: "2024-12-01 00:00:00",
        PackageStartTimeRangeEnd: codeBuddyTimestamp(new Date()),
      }),
      timeoutMs: REQUEST_TIMEOUT_MS,
      responseType: "text",
    });
  } catch {
    return { hide: true };
  }
  if (!response || typeof response.status !== "number") return { hide: true };
  if (response.status === 401 || response.status === 403) {
    return { hide: true, tooltip: "登录凭据失效，请重新登录" };
  }
  if (response.status < 200 || response.status >= 300) {
    return { hide: true, tooltip: `余额查询失败 (HTTP ${response.status})` };
  }
  let payload;
  try {
    payload = JSON.parse(String(response.bodyText ?? ""));
  } catch {
    return { hide: true, tooltip: "余额查询异常：响应不是 JSON" };
  }
  const root =
    payload && typeof payload === "object" && payload.data && typeof payload.data === "object"
      ? payload.data
      : payload;
  const accounts = root?.Response?.Data?.Accounts ?? root?.Data?.Accounts ?? [];
  if (!Array.isArray(accounts)) return { hide: true };
  let left = 0;
  for (const account of accounts) {
    if (!account || typeof account !== "object") continue;
    const remain = Number(account.CycleCapacityRemainPrecise);
    if (Number.isFinite(remain)) left += remain;
  }
  return { balance: Math.round(left * 10) / 10, currency: "" };
}

/** 账户余额 fetcher，按 scope 匹配的供应商分派。 */
export async function onProviderBalance(request) {
  const provider = request?.provider ?? {};
  const baseUrl = String(provider.baseUrl ?? "").toLowerCase();
  const vendorKey = String(provider.vendorKey ?? "").toLowerCase();
  const apiKey = String(request?.apiKey ?? "").trim();
  if (!apiKey) return null;
  if (vendorKey === "deepseek" || baseUrl.startsWith("https://api.deepseek.com")) {
    return await fetchBearerBalance(DEEPSEEK_BALANCE_URL, apiKey, "total_balance", "¥");
  }
  if (vendorKey === "siliconflow" || baseUrl.startsWith("https://api.siliconflow.cn")) {
    return await fetchBearerBalance(SILICONFLOW_BALANCE_URL, apiKey, "totalBalance", "¥");
  }
  if (vendorKey === "codebuddy" || baseUrl.startsWith("https://copilot.tencent.com")) {
    return await fetchCodeBuddyBalance(apiKey);
  }
  return null;
}

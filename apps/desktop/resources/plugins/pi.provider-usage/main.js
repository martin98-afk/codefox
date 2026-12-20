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

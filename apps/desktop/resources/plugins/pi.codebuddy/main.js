/**
 * CodeBuddy — bundled first-party OAuth provider plugin.
 *
 * 协议参考 DriFox 的 buddy_auth.py（CodeBuddyIDE 1.106.1 客户端逆向）：
 * - 登录：POST /v2/plugin/auth/state?platform=ide → 浏览器授权 → 轮询
 *   GET /v2/plugin/auth/token?state=...（业务码 11217 = 未就绪）→
 *   轮询 GET /v2/plugin/login/account?state=...（业务码 12151 = 未就绪）
 * - 刷新：POST /v2/plugin/auth/token/refresh（refresh_token 走 X-Refresh-Token 头）
 * 响应统一包裹为 {code, message, data}，业务码以响应体为准。
 */

const ENDPOINT = "https://copilot.tencent.com";
const AUTH_STATE_PATH = "/v2/plugin/auth/state";
const AUTH_TOKEN_PATH = "/v2/plugin/auth/token";
const LOGIN_ACCOUNT_PATH = "/v2/plugin/login/account";
const TOKEN_REFRESH_PATH = "/v2/plugin/auth/token/refresh";
const CODE_TOKEN_NOT_READY = 11217;
const CODE_ACCOUNT_NOT_READY = 12151;
const LOGIN_POLL_INTERVAL_MS = 1000;
const LOGIN_TIMEOUT_MS = 280_000;
const REQUEST_TIMEOUT_MS = 30_000;
// 服务端未回过期时间，按实测有效期记（DriFox buddy_auth._TOKEN_TTL_SEC）。
const TOKEN_TTL_MS = 72 * 3600 * 1000;

// 服务端要求 /v2/plugin/* 路由走顶层导航：Electron 主进程的全局 fetch 是
// Chromium net.fetch，默认带 sec-fetch-mode: no-cors / sec-fetch-dest: empty，
// 会被网关拒绝（400 "login auth route must be requested via top-level navigation"）。
// 显式声明导航语义的 Sec-Fetch 头可以覆盖它们，且不会覆盖自定义 User-Agent。
const EXTRA_HEADERS = {
  "X-Domain": "copilot.tencent.com",
  "X-Product": "SaaS",
  "X-Product-Code": "codebuddy",
  "User-Agent": "CodeBuddyIDE/1.106.1",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Site": "none",
  "Sec-Fetch-User": "?1",
};

function buildHeaders(accessToken = "", refreshToken = "") {
  const headers = { ...EXTRA_HEADERS, "Content-Type": "application/json" };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  if (refreshToken) headers["X-Refresh-Token"] = refreshToken;
  return headers;
}

function payloadData(payload) {
  const data = payload?.data;
  return data && typeof data === "object" && !Array.isArray(data) ? data : payload ?? {};
}

async function apiRequest(
  path,
  { method = "GET", body, accessToken = "", refreshToken = "" } = {},
) {
  const response = await pi.net.fetch({
    url: `${ENDPOINT}${path}`,
    method,
    headers: buildHeaders(accessToken, refreshToken),
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    timeoutMs: REQUEST_TIMEOUT_MS,
    responseType: "text",
  });
  let payload;
  try {
    payload = JSON.parse(String(response?.bodyText ?? ""));
  } catch {
    payload = { code: -1, message: `HTTP ${response?.status ?? 0}` };
  }
  if (!payload || typeof payload !== "object") payload = { code: -1 };
  return payload;
}

function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new Error("login cancelled"));
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(new Error("login cancelled"));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

async function login(request, signal) {
  const loginId = request.loginId;
  const statePayload = await apiRequest(`${AUTH_STATE_PATH}?platform=ide`, {
    method: "POST",
    body: {},
  });
  const stateData = payloadData(statePayload);
  const state = String(stateData.state ?? "");
  const authUrl = String(stateData.authUrl ?? "");
  if (!state || !authUrl) {
    throw new Error("CodeBuddy auth/state response is missing state or authUrl");
  }
  if (loginId) {
    await pi.providers.oauth.notify(loginId, {
      kind: "authUrl",
      url: authUrl,
      instructions: "在浏览器中完成 CodeBuddy 授权后返回此窗口",
    });
    await pi.providers.oauth.notify(loginId, { kind: "info", message: "等待浏览器授权…" });
  }
  const deadline = Date.now() + LOGIN_TIMEOUT_MS;
  let accessToken = "";
  let refreshToken = "";
  let token = {};
  while (Date.now() < deadline) {
    if (signal?.aborted) throw new Error("login cancelled");
    const payload = await apiRequest(`${AUTH_TOKEN_PATH}?state=${encodeURIComponent(state)}`);
    if (payload.code === CODE_TOKEN_NOT_READY) {
      await sleep(LOGIN_POLL_INTERVAL_MS, signal);
      continue;
    }
    token = payloadData(payload);
    // 真机实测：字段为驼峰 accessToken/refreshToken；token 一次性，取空后无法重试
    accessToken = token.accessToken || token.access_token || "";
    refreshToken = token.refreshToken || token.refresh_token || "";
    if (accessToken) break;
    await sleep(LOGIN_POLL_INTERVAL_MS, signal);
  }
  if (!accessToken) throw new Error("CodeBuddy login timed out");
  let account = {};
  while (Date.now() < deadline) {
    if (signal?.aborted) throw new Error("login cancelled");
    const payload = await apiRequest(`${LOGIN_ACCOUNT_PATH}?state=${encodeURIComponent(state)}`, {
      accessToken,
    });
    if (payload.code === CODE_ACCOUNT_NOT_READY) {
      await sleep(LOGIN_POLL_INTERVAL_MS, signal);
      continue;
    }
    account = payloadData(payload);
    break;
  }
  const expiresIn = Number(token.expiresIn ?? token.expires_in);
  const accountLabel = String(
    account.nickname || account.email || account.name || account.uid || "",
  ).trim();
  return {
    accessToken,
    ...(refreshToken ? { refreshToken } : {}),
    expiresAt:
      Date.now() + (Number.isFinite(expiresIn) && expiresIn > 0 ? expiresIn * 1000 : TOKEN_TTL_MS),
    ...(accountLabel ? { accountLabel: accountLabel.slice(0, 256) } : {}),
    headers: EXTRA_HEADERS,
  };
}

async function refresh(request) {
  const credential = request.credential ?? {};
  const refreshToken = String(credential.refreshToken ?? "").trim();
  if (!refreshToken) throw new Error("CodeBuddy refresh token is missing");
  const payload = await apiRequest(TOKEN_REFRESH_PATH, {
    method: "POST",
    body: {},
    refreshToken,
  });
  if (payload.code !== undefined && payload.code !== 0) {
    throw new Error("CodeBuddy token refresh failed");
  }
  const data = payloadData(payload);
  const accessToken = data.accessToken || data.access_token || "";
  if (!accessToken) throw new Error("CodeBuddy token refresh returned no access token");
  const nextRefresh = data.refreshToken || data.refresh_token || refreshToken;
  return {
    accessToken,
    refreshToken: nextRefresh,
    expiresAt: Date.now() + TOKEN_TTL_MS,
    ...(credential.accountLabel ? { accountLabel: credential.accountLabel } : {}),
    headers: EXTRA_HEADERS,
  };
}

/** OAuth login/refresh for the declared CodeBuddy provider. */
export async function onProviderOAuth(request, context) {
  if (request?.operation === "refresh") return await refresh(request);
  return await login(request, context?.signal);
}

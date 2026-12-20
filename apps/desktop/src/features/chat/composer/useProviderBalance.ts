import { useEffect, useState } from "react";
import { api } from "../../../lib/api";

/** Account balance shown beside the composer usage ring. */
export type ProviderBalanceState = {
  balance: number;
  currency: string;
  tooltip?: string;
};

type BalanceResponse = {
  ok: boolean;
  error?: string;
  balance?: { balance: number; currency: string } | null;
  hide?: boolean;
  tooltip?: string;
};

const POLL_MS = 60_000;

/** Map a main-process balance response into display state; null hides the label. */
export function toProviderBalance(
  result: BalanceResponse | null | undefined,
): ProviderBalanceState | null {
  if (!result?.ok || result.hide) return null;
  const balance = result.balance;
  if (!balance || typeof balance.balance !== "number" || !Number.isFinite(balance.balance)) {
    return null;
  }
  return {
    balance: balance.balance,
    currency: typeof balance.currency === "string" ? balance.currency : "",
    ...(result.tooltip ? { tooltip: result.tooltip } : {}),
  };
}

/**
 * Poll the configured provider's account balance so the composer label
 * reflects out-of-band changes. Providers without a balance fetcher resolve
 * to `ok:false`, which keeps the label hidden.
 */
export function useProviderBalance(
  providerId: string | undefined,
): ProviderBalanceState | null {
  const [balance, setBalance] = useState<ProviderBalanceState | null>(null);
  useEffect(() => {
    let cancelled = false;
    setBalance(null);
    if (!providerId) return;
    const load = () => {
      void api
        .providerBalance(providerId)
        .then((result) => {
          if (!cancelled) setBalance(toProviderBalance(result));
        })
        .catch(() => {
          if (!cancelled) setBalance(null);
        });
    };
    load();
    const timer = window.setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [providerId]);
  return balance;
}

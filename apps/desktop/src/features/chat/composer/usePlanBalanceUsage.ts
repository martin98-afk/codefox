import { useEffect, useState } from "react";
import { api } from "../../../lib/api";
import type { PlanBalanceUsage } from "./PlanBalanceRing";

type UsageWindow = { percent: number; resetSec: number } | null | undefined;

type UsageResponse = {
  ok: boolean;
  error?: string;
  usage?: {
    rolling?: UsageWindow;
    weekly?: UsageWindow;
    monthly?: UsageWindow;
  } | null;
};

const POLL_MS = 60_000;

/** Map a main-process usage response into ring percentages; null hides the ring. */
export function toPlanBalanceUsage(
  result: UsageResponse | null | undefined,
): PlanBalanceUsage | null {
  const usage = result?.ok ? result.usage : null;
  if (!usage) return null;
  const rolling = usage.rolling ?? null;
  const weekly = usage.weekly ?? null;
  const monthly = usage.monthly ?? null;
  if (!rolling && !weekly && !monthly) return null;
  return {
    rollingPercent: rolling?.percent ?? null,
    weeklyPercent: weekly?.percent ?? null,
    monthlyPercent: monthly?.percent ?? null,
    rollingResetSec: rolling?.resetSec ?? null,
    weeklyResetSec: weekly?.resetSec ?? null,
    monthlyResetSec: monthly?.resetSec ?? null,
  };
}

/**
 * Poll the configured provider's plan usage so the composer ring reflects
 * out-of-band quota changes. Providers without a usage endpoint resolve to
 * `ok:false`, which keeps the ring hidden.
 */
export function usePlanBalanceUsage(
  providerId: string | undefined,
): PlanBalanceUsage | null {
  const [usage, setUsage] = useState<PlanBalanceUsage | null>(null);
  useEffect(() => {
    let cancelled = false;
    setUsage(null);
    if (!providerId) return;
    const load = () => {
      void api
        .providerUsage(providerId)
        .then((result) => {
          if (!cancelled) setUsage(toPlanBalanceUsage(result));
        })
        .catch(() => {
          if (!cancelled) setUsage(null);
        });
    };
    load();
    const timer = window.setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [providerId]);
  return usage;
}

import { useTranslation } from "react-i18next";
import type { ProviderBalanceState } from "./useProviderBalance";

/**
 * Account balance label beside the composer usage ring, ported from the
 * DriFox BalanceDisplay: one decimal with the currency symbol, colour-coded by
 * remaining balance (negative red, <1 yellow, <10 orange, otherwise blue).
 */
export function ProviderBalance({ balance }: { balance?: ProviderBalanceState | null }) {
  const { t } = useTranslation();
  if (!balance) return null;
  const amount = balance.balance;
  const level =
    amount < 0 ? "negative" : amount < 1 ? "critical" : amount < 10 ? "low" : "normal";
  const text = `${balance.currency}${amount.toFixed(1)}`;
  const label = balance.tooltip ?? t("chat.providerBalance", { amount: text });
  return (
    <span
      className="provider-balance"
      data-level={level}
      role="img"
      tabIndex={0}
      aria-label={label}
      title={label}
    >
      {text}
    </span>
  );
}

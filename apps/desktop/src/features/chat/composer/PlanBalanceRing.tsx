import { useTranslation } from "react-i18next";

/**
 * Three concentric quota arcs — 5h rolling / weekly / monthly plan usage —
 * ported from the DriFox composer's CodingPlanRing. Only rendered arcs carry a
 * value; without plan data the ring stays hidden until a provider quota source
 * feeds `usage`.
 */
export type PlanBalanceUsage = {
  rollingPercent?: number | null;
  weeklyPercent?: number | null;
  monthlyPercent?: number | null;
  rollingResetSec?: number | null;
  weeklyResetSec?: number | null;
  monthlyResetSec?: number | null;
  title?: string;
};

const RADII = [9.5, 7, 4.5];
const CIRCUMFERENCES = RADII.map((radius) => 2 * Math.PI * radius);
const LAYER_CLASS = [
  "plan-balance-ring-rolling",
  "plan-balance-ring-weekly",
  "plan-balance-ring-monthly",
] as const;

function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

export function PlanBalanceRing({ usage }: { usage?: PlanBalanceUsage | null }) {
  const { t, i18n } = useTranslation();
  const percents = [
    usage?.rollingPercent ?? null,
    usage?.weeklyPercent ?? null,
    usage?.monthlyPercent ?? null,
  ];
  if (percents.every((value) => value == null)) return null;
  const layers = [
    {
      percent: percents[0],
      resetSec: usage?.rollingResetSec ?? null,
      labelKey: "chat.planBalanceRolling" as const,
      layerClass: LAYER_CLASS[0],
    },
    {
      percent: percents[1],
      resetSec: usage?.weeklyResetSec ?? null,
      labelKey: "chat.planBalanceWeekly" as const,
      layerClass: LAYER_CLASS[1],
    },
    {
      percent: percents[2],
      resetSec: usage?.monthlyResetSec ?? null,
      labelKey: "chat.planBalanceMonthly" as const,
      layerClass: LAYER_CLASS[2],
    },
  ];
  const joiner = (i18n.language ?? "").toLowerCase().startsWith("zh") ? "" : " ";
  const formatResetCountdown = (seconds: number): string => {
    const total = Math.max(0, Math.floor(seconds));
    const days = Math.floor(total / 86400);
    const hours = Math.floor((total % 86400) / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const parts: string[] = [];
    if (days > 0) parts.push(t("chat.planBalanceUnitDay", { count: days }));
    if (hours > 0) parts.push(t("chat.planBalanceUnitHour", { count: hours }));
    if (minutes > 0 || parts.length === 0) {
      parts.push(t("chat.planBalanceUnitMinute", { count: Math.max(1, minutes) }));
    }
    return parts.join(joiner);
  };
  const activeLayers = layers.filter(
    (layer): layer is (typeof layers)[number] & { percent: number } => layer.percent != null,
  );
  const segments = activeLayers.map((layer) => {
    const base = `${t(layer.labelKey)} ${formatPercent(layer.percent)}`;
    return layer.resetSec == null
      ? base
      : `${base} (${t("chat.planBalanceResetsIn", { time: formatResetCountdown(layer.resetSec) })})`;
  });
  const label =
    usage?.title ??
    (segments.length > 0
      ? `${t("chat.planBalanceTitle")}: ${segments.join(" · ")}`
      : t("chat.planBalanceEmpty"));
  return (
    <span
      className="plan-balance-ring"
      role="img"
      tabIndex={0}
      aria-label={label}
      data-has-data={activeLayers.length > 0 ? "true" : "false"}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {RADII.map((radius, index) => (
          <circle
            key={`track-${LAYER_CLASS[index]}`}
            className="plan-balance-ring-track"
            cx="12"
            cy="12"
            r={radius}
          />
        ))}
        {percents.map((percent, index) =>
          percent == null ? null : (
            <circle
              key={`arc-${LAYER_CLASS[index]}`}
              className={`plan-balance-ring-arc ${LAYER_CLASS[index]}`}
              cx="12"
              cy="12"
              r={RADII[index]}
              strokeDasharray={CIRCUMFERENCES[index]}
              strokeDashoffset={
                CIRCUMFERENCES[index] *
                (1 - Math.min(100, Math.max(0, percent)) / 100)
              }
              transform="rotate(-90 12 12)"
            />
          ),
        )}
      </svg>
      <span className="plan-balance-tooltip" role="tooltip" aria-hidden="true">
        <span className="plan-balance-tooltip-title">{t("chat.planBalanceTitle")}</span>
        <span className="plan-balance-tooltip-rows">
          {activeLayers.map((layer) => (
            <span key={layer.labelKey} className="plan-balance-tooltip-row">
              <span className="plan-balance-tooltip-row-head">
                <span className="plan-balance-tooltip-row-label">{t(layer.labelKey)}</span>
                {layer.resetSec != null ? (
                  <span className="plan-balance-tooltip-row-reset">
                    {t("chat.planBalanceResetsIn", { time: formatResetCountdown(layer.resetSec) })}
                  </span>
                ) : null}
              </span>
              <span className="plan-balance-tooltip-row-bar">
                <span className="plan-balance-tooltip-track">
                  <span
                    className={`plan-balance-tooltip-fill ${layer.layerClass}`}
                    style={{ width: `${Math.min(100, Math.max(0, layer.percent))}%` }}
                  />
                </span>
                <span className="plan-balance-tooltip-percent">{formatPercent(layer.percent)}</span>
              </span>
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

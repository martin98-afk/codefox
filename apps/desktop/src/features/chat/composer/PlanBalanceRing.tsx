import { useTranslation } from "react-i18next";

/**
 * Three concentric quota arcs — 5h rolling / weekly / monthly plan usage —
 * ported from the DriFox composer's CodingPlanRing. Only rendered arcs carry a
 * value; without plan data the ring stays as a neutral track until a provider
 * quota source feeds `usage`.
 */
export type PlanBalanceUsage = {
  rollingPercent?: number | null;
  weeklyPercent?: number | null;
  monthlyPercent?: number | null;
  title?: string;
};

const RADII = [9.5, 7, 4.5];
const CIRCUMFERENCES = RADII.map((radius) => 2 * Math.PI * radius);
const LAYER_CLASS = [
  "plan-balance-ring-rolling",
  "plan-balance-ring-weekly",
  "plan-balance-ring-monthly",
] as const;

export function PlanBalanceRing({ usage }: { usage?: PlanBalanceUsage | null }) {
  const { t } = useTranslation();
  const percents = [
    usage?.rollingPercent ?? null,
    usage?.weeklyPercent ?? null,
    usage?.monthlyPercent ?? null,
  ];
  if (percents.every((value) => value == null)) return null;
  const label = usage?.title ?? t("chat.planBalanceEmpty");
  return (
    <span
      className="plan-balance-ring"
      role="img"
      title={label}
      aria-label={label}
      data-has-data={percents.some((value) => value != null) ? "true" : "false"}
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
    </span>
  );
}

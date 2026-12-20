import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  fastModeBillingOn,
  nativeWebSearchSupportedOn,
  publishedThinkingLevels,
  type ModelBinding,
  type ModelInfo,
  type ProviderPublic,
} from "@pi-desktop/shared";
import { api } from "../../../lib/api";
import { useAppStore } from "../../../stores/app-store";
import { ModelAdvancedSettings } from "../../../components/settings/ModelAdvancedSettings";
import { IconChevronLeft, IconX } from "../../../components/icons";
import { TooltipButton, cx } from "../../../components/ui";
import { sameComposerModelId } from "../../../lib/composer-models";

export type ComposerModelParametersProps = {
  provider: ProviderPublic;
  model: ModelInfo;
  binding: ModelBinding;
  providerDisplayName: string;
  modelDisplayName: string;
  onBack: () => void;
  onClose: () => void;
};

type LimitField = "contextWindow" | "maxTokens";

/** Same baseline rules the settings model sheet uses for its limit hints. */
function publishedModelLimit(info: ModelInfo | undefined, field: LimitField): number | undefined {
  if (!info) return undefined;
  const published = field === "contextWindow" ? info.limit?.context : info.limit?.output;
  if (published !== undefined) return published;
  if (info.catalogSource === "models.dev" || info.source === "discovered") return undefined;
  return field === "contextWindow" ? info.contextWindow : info.maxTokens;
}

type FastModeHintKey =
  | "settings.fastModeAllowedSubscriptionHint"
  | "settings.fastModeAllowedUsageHint"
  | "settings.fastModeAllowedUnsupported";

/**
 * Model parameters sub-page inside the composer's model picker (DriFox's
 * second sheet). It reuses the same per-model fields the provider
 * configuration sheet exposes and auto-saves every edit back to the provider.
 */
export function ComposerModelParameters({
  provider,
  model,
  binding,
  providerDisplayName,
  modelDisplayName,
  onBack,
  onClose,
}: ComposerModelParametersProps) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState<ModelBinding>(binding);
  const draftRef = useRef(draft);
  draftRef.current = draft;
  const providerRef = useRef(provider);
  providerRef.current = provider;
  const timerRef = useRef<number | null>(null);
  const dirtyRef = useRef(false);
  const mountedRef = useRef(true);
  const revisionRef = useRef(0);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [error, setError] = useState("");

  const persist = useCallback((next: ModelBinding) => {
    const revision = ++revisionRef.current;
    dirtyRef.current = false;
    const currentProvider = providerRef.current;
    const models = currentProvider.models.some((entry) =>
      sameComposerModelId(entry.id, next.id),
    )
      ? currentProvider.models.map((entry) =>
          sameComposerModelId(entry.id, next.id) ? next : entry,
        )
      : [...currentProvider.models, next];
    void api
      .updateProvider({ id: currentProvider.id, models })
      .then(() => useAppStore.getState().refreshProviders())
      .then(() => {
        if (mountedRef.current && revisionRef.current === revision) setStatus("idle");
      })
      .catch((cause) => {
        if (!mountedRef.current || revisionRef.current !== revision) return;
        setStatus("error");
        setError(cause instanceof Error ? cause.message : String(cause));
      });
  }, []);

  const updateBinding = useCallback(
    (_id: string, patch: Partial<ModelBinding>) => {
      const next = { ...draftRef.current, ...patch };
      draftRef.current = next;
      setDraft(next);
      dirtyRef.current = true;
      setStatus("saving");
      setError("");
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        persist(next);
      }, 280);
    },
    [persist],
  );

  // Flush the last pending edit when closing/backing out, even before the
  // debounce window elapsed.
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
        if (dirtyRef.current) persist(draftRef.current);
      }
    };
  }, [persist]);

  const fastModeBilling = fastModeBillingOn(provider.apiStyle);
  const fastModeHint: FastModeHintKey =
    fastModeBilling === "subscription"
      ? "settings.fastModeAllowedSubscriptionHint"
      : fastModeBilling === "usage"
        ? "settings.fastModeAllowedUsageHint"
        : "settings.fastModeAllowedUnsupported";
  const followsCatalog =
    draft.contextWindowSource !== "user" &&
    publishedModelLimit(model, "contextWindow") !== undefined;
  const statusText = error
    ? error
    : status === "saving"
      ? t("settings.saving")
      : t("settings.autoSaveHint");

  return (
    <div className="composer-model-params-root">
      <header className="composer-model-params-head">
        <div className="composer-model-params-title">
          <strong>{t("settings.modelParams")}</strong>
          <span title={`${providerDisplayName} · ${modelDisplayName}`}>
            {providerDisplayName} · {modelDisplayName}
          </span>
        </div>
        <TooltipButton
          type="button"
          className="composer-model-picker-close"
          tooltip={t("settings.close")}
          ariaLabel={t("settings.close")}
          onClick={onClose}
        >
          <IconX size={12} aria-hidden="true" />
        </TooltipButton>
      </header>
      <div className="composer-model-params-body">
        <ModelAdvancedSettings
          id="composer-model-params-advanced"
          hidden={false}
          binding={draft}
          info={model}
          publishedLevels={publishedThinkingLevels(model)}
          followsCatalog={followsCatalog}
          apiStyle={provider.apiStyle}
          busy={status === "saving"}
          imageModelSelected={false}
          nativeWebSearchWireCapable={nativeWebSearchSupportedOn(
            provider.apiStyle,
            provider.baseUrl,
          )}
          fastModeBilling={fastModeBilling}
          fastModeHint={fastModeHint}
          updateBinding={updateBinding}
        />
      </div>
      <footer className="composer-model-params-foot">
        <button type="button" className="composer-model-params-back" onClick={onBack}>
          <IconChevronLeft size={14} aria-hidden="true" />
          {t("settings.back")}
        </button>
        <span
          className={cx("composer-model-params-status", error && "is-error")}
          role="status"
          title={error || undefined}
        >
          {statusText}
        </span>
      </footer>
    </div>
  );
}

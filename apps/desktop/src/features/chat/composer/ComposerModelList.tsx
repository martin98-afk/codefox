import { formatTokenCount, type ModelInfo, type ProviderPublic } from "@pi-desktop/shared";
import type { TFunction } from "i18next";
import type { RefObject } from "react";
import {
  IconActivity,
  IconCheck,
  IconChevronDown,
  IconImage,
  IconInfo,
  IconPencil,
  IconPlus,
  IconSearch,
  IconSliders,
  IconSparkles,
  IconX,
} from "../../../components/icons";
import { Tooltip, TooltipButton } from "../../../components/ui";
import {
  composerModelBadges,
  composerModelBinding,
  composerModelDisplayName,
  sameComposerModelId,
} from "../../../lib/composer-models";
import { providerDisplayName } from "../../../lib/provider-display";
import type { ComposerModelSection } from "./hooks/useComposerModelMenu";

export type ComposerModelGroup = {
  provider: ProviderPublic;
  providerDisplayName: string;
  models: ModelInfo[];
};

type ModelRowProps = {
  t: TFunction;
  provider: ProviderPublic;
  model: ModelInfo;
  index: number;
  highlighted: boolean;
  active: boolean;
  selectModel: (provider: ProviderPublic, modelId: string) => void | Promise<void>;
};

function formatModelPrice(value: number | undefined): string {
  if (typeof value !== "number" || !Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  return Number(value.toFixed(4)).toString();
}

function providerInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "?";
  return (Array.from(trimmed)[0] ?? "?").toUpperCase();
}

function ModelRow({ t, provider, model, index, highlighted, active, selectModel }: ModelRowProps) {
  const alias = composerModelBinding(provider, model.modelId)?.alias?.trim();
  const optionDisplayName = composerModelDisplayName(provider, model.modelId);
  const badges = composerModelBadges(model, provider);
  const thinking = badges.includes("reasoning");
  const effort =
    thinking &&
    ((model.supportedThinkingLevels?.length ?? 0) > 1 ||
      (model.reasoningOptions?.length ?? 0) > 1);
  const vision = badges.includes("vision");
  const info = [
    model.modelId !== optionDisplayName ? model.modelId : "",
    model.description ?? "",
    model.contextWindow ? formatTokenCount(model.contextWindow) : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <button
      type="button"
      data-model-index={index}
      className={`composer-model-picker-row ${active ? "active" : ""} ${highlighted ? "kb-active" : ""}`}
      role="menuitemradio"
      aria-checked={active}
      onClick={() => void selectModel(provider, model.modelId)}
    >
      <span className="composer-model-picker-cell-name">
        <span className="composer-model-check-slot" aria-hidden="true">
          {active ? <IconCheck size={13} className="composer-model-check" /> : null}
        </span>
        <span className={`composer-model-label ${alias ? "is-alias" : ""}`}>
          {alias || optionDisplayName}
        </span>
      </span>
      <span className="composer-model-picker-price">{formatModelPrice(model.cost?.input)}</span>
      <span className="composer-model-picker-price">{formatModelPrice(model.cost?.output)}</span>
      <span className="composer-model-picker-price">{formatModelPrice(model.cost?.cacheRead)}</span>
      <span className="composer-model-picker-caps">
        {thinking ? (
          <Tooltip
            label={t("chat.thinkingCapability")}
            className="composer-model-picker-tip"
            focusable={false}
          >
            <span
              className="composer-model-picker-badge is-think"
              role="img"
              aria-label={t("chat.thinkingCapability")}
            >
              <IconSparkles size={12} aria-hidden="true" />
            </span>
          </Tooltip>
        ) : null}
        {effort ? (
          <Tooltip
            label={t("chat.effortCapability")}
            className="composer-model-picker-tip"
            focusable={false}
          >
            <span
              className="composer-model-picker-badge is-effort"
              role="img"
              aria-label={t("chat.effortCapability")}
            >
              <IconActivity size={12} aria-hidden="true" />
            </span>
          </Tooltip>
        ) : null}
        {vision ? (
          <Tooltip
            label={t("chat.multimodalCapability")}
            className="composer-model-picker-tip"
            focusable={false}
          >
            <span
              className="composer-model-picker-badge is-vision"
              role="img"
              aria-label={t("chat.multimodalCapability")}
            >
              <IconImage size={12} aria-hidden="true" />
            </span>
          </Tooltip>
        ) : null}
      </span>
      <span className="composer-model-picker-tail">
        {info ? (
          <Tooltip
            label={info}
            className="composer-model-picker-tip"
            tooltipClassName="ui-tooltip-help"
            focusable={false}
          >
            <span className="composer-model-picker-info" role="img" aria-label={info}>
              <IconInfo size={13} aria-hidden="true" />
            </span>
          </Tooltip>
        ) : null}
      </span>
    </button>
  );
}

/**
 * One scrollable provider-grouped model sheet in the DriFox layout: fixed
 * column header, sticky collapsible provider groups with price and capability
 * columns, and a footer search field. Selection is owned by the caller.
 */
export function ComposerModelList({
  t, query, setQuery, modelSearchRef, modelListRef,
  modelGroups, modelHighlight, setModelHighlight, selectedProviderId, selectedModelId, selectModel,
  searching, sections, activeSection, sectionStep, selectSection, showSectionRail, paneRows,
  recentEntries, collapsedGroups, toggleProviderGroup, onAddProvider, onOpenModelParams, onEditProvider, onClose,
}: {
  onAddProvider?: () => void;
  onOpenModelParams?: () => void;
  onEditProvider?: (provider: ProviderPublic) => void;
  onClose?: () => void;
  paneRows: number;
  recentEntries: Array<{ provider: ProviderPublic; model: ModelInfo }>;
  sections: ComposerModelSection[];
  activeSection: string | null;
  sectionStep: number;
  selectSection: (id: string) => void;
  showSectionRail: boolean;
  searching: boolean;
  t: TFunction;
  query: string;
  setQuery: (query: string) => void;
  modelSearchRef: RefObject<HTMLInputElement | null>;
  modelListRef: RefObject<HTMLDivElement | null>;
  modelGroups: ComposerModelGroup[];
  modelHighlight: number;
  setModelHighlight: (index: number) => void;
  selectedProviderId?: string;
  selectedModelId?: string;
  selectModel: (provider: ProviderPublic, modelId: string) => void | Promise<void>;
  collapsedGroups?: ReadonlySet<string>;
  toggleProviderGroup?: (providerId: string) => void;
}) {
  // These legacy rail props remain in the controller shape for other
  // composer surfaces; this sheet deliberately renders one scroll list.
  void sections;
  void activeSection;
  void sectionStep;
  void selectSection;
  void showSectionRail;
  void paneRows;
  void recentEntries;
  const isActive = (provider: ProviderPublic, model: ModelInfo) =>
    selectedProviderId === provider.id && sameComposerModelId(selectedModelId ?? "", model.modelId);
  const totalCount = modelGroups.reduce((sum, group) => sum + group.models.length, 0);
  let flatIndex = 0;
  return (
    <div className="composer-model-picker" data-searching={searching ? "true" : undefined}>
      <header className="composer-model-picker-head">
        <div className="composer-model-picker-title-cell">
          <span className="composer-model-picker-title">{t("chat.chooseModel")}</span>
          <span className="composer-model-picker-count">{totalCount}</span>
          <span className="composer-model-picker-unit">{t("chat.modelColumnUnit")}</span>
        </div>
        <span className="composer-model-picker-col">{t("chat.modelColumnInput")}</span>
        <span className="composer-model-picker-col">{t("chat.modelColumnOutput")}</span>
        <span className="composer-model-picker-col">{t("chat.modelColumnCacheRead")}</span>
        <span className="composer-model-picker-col is-caps">{t("chat.modelColumnCapabilities")}</span>
        <TooltipButton
          type="button"
          className="composer-model-picker-close"
          tooltip={t("settings.close")}
          ariaLabel={t("settings.close")}
          onClick={() => onClose?.()}
        >
          <IconX size={12} aria-hidden="true" />
        </TooltipButton>
      </header>
      <div className="composer-model-picker-body" ref={modelListRef}>
        {totalCount === 0 ? (
          <div className="composer-model-picker-empty">{t("chat.noModelResults")}</div>
        ) : null}
        {modelGroups.map((group) => {
          const collapsed = !searching && Boolean(collapsedGroups?.has(group.provider.id));
          return (
            <section key={group.provider.id} className="composer-model-picker-provider">
              <div className="composer-model-picker-provider-head">
                <button
                  type="button"
                  className="composer-model-picker-provider-fold"
                  aria-expanded={!collapsed}
                  onClick={() => toggleProviderGroup?.(group.provider.id)}
                >
                  <span
                    className="composer-model-picker-chevron"
                    data-collapsed={collapsed ? "true" : undefined}
                    aria-hidden="true"
                  >
                    <IconChevronDown size={13} />
                  </span>
                  <span className="composer-model-picker-provider-icon" aria-hidden="true">
                    {providerInitial(group.providerDisplayName)}
                  </span>
                  <span className="composer-model-picker-provider-name">
                    {group.providerDisplayName}
                  </span>
                  <span className="composer-model-picker-provider-count">
                    {group.models.length}
                  </span>
                </button>
                {onEditProvider ? (
                  <TooltipButton
                    type="button"
                    className="composer-model-picker-provider-edit"
                    tooltip={t("settings.editProvider")}
                    ariaLabel={`${t("settings.editProvider")} ${group.providerDisplayName}`}
                    onClick={() => onEditProvider(group.provider)}
                  >
                    <IconPencil size={13} aria-hidden="true" />
                  </TooltipButton>
                ) : null}
              </div>
              {collapsed ? null : (
                <div
                  className="composer-model-picker-rows"
                  role="group"
                  aria-label={group.providerDisplayName}
                >
                  {group.models.map((model) => {
                    const index = flatIndex++;
                    return (
                      <ModelRow
                        key={`${group.provider.id}:${model.modelId}`}
                        t={t}
                        provider={group.provider}
                        model={model}
                        index={index}
                        highlighted={modelHighlight === index}
                        active={isActive(group.provider, model)}
                        selectModel={selectModel}
                      />
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
      <footer className="composer-model-picker-foot">
        {onAddProvider || onOpenModelParams ? (
          <>
            {onAddProvider ? (
              <TooltipButton
                type="button"
                className="composer-model-picker-action"
                tooltip={t("settings.addProvider")}
                ariaLabel={t("settings.addProvider")}
                onClick={onAddProvider}
              >
                <IconPlus size={14} aria-hidden="true" />
              </TooltipButton>
            ) : null}
            {onOpenModelParams ? (
              <TooltipButton
                type="button"
                className="composer-model-picker-action"
                tooltip={t("settings.modelParams")}
                ariaLabel={t("settings.modelParams")}
                onClick={onOpenModelParams}
              >
                <IconSliders size={14} aria-hidden="true" />
              </TooltipButton>
            ) : null}
          </>
        ) : null}
        <label className="composer-model-picker-search">
          <IconSearch size={14} aria-hidden="true" />
          <span className="sr-only">{t("chat.searchModelsOrProviders")}</span>
          <input
            ref={modelSearchRef}
            type="text"
            value={query}
            placeholder={t("chat.searchModelsOrProviders")}
            aria-label={t("chat.searchModelsOrProviders")}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            onChange={(event) => setQuery(event.target.value)}
            onBlur={() => setModelHighlight(-1)}
          />
          {query ? (
            <button
              type="button"
              className="composer-model-search-clear"
              aria-label={t("settings.clearSearch")}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setQuery("");
                setModelHighlight(-1);
                modelSearchRef.current?.focus();
              }}
            >
              <IconX size={11} aria-hidden="true" />
            </button>
          ) : null}
        </label>
      </footer>
    </div>
  );
}

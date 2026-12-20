import type { TFunction } from "i18next";
import { useEffect, useState, type ReactNode } from "react";
import type { ModelBinding, ModelInfo, ProviderPublic } from "@pi-desktop/shared";
import { ComposerModelList } from "./ComposerModelList";
import { ComposerModelParameters } from "./ComposerModelParameters";
import { AnchoredMenu } from "../../../components/settings/AnchoredMenu";
import { IconBot, IconChevronDown, IconZap } from "../../../components/icons";
import { providerIcon } from "../../../components/settings/ServiceMonogram";
import { TooltipButton } from "../../../components/ui";
import { composerModelBinding, composerModelDisplayName, sameComposerModelId } from "../../../lib/composer-models";
import { useModelConfigRequest, type ModelConfigRequestTarget } from "../../settings/model-config-request";
import type { useComposerModelMenu } from "./hooks/useComposerModelMenu";

type ModelMenuController = ReturnType<typeof useComposerModelMenu>;

/** Next stop when the composer thinking badge is clicked; wraps at the end. */
export function nextThinkingLevel(
  levels: readonly string[],
  current: string,
): string | null {
  if (levels.length === 0) return null;
  const index = levels.indexOf(current);
  return levels[(index + 1 + levels.length) % levels.length] ?? null;
}

export type ComposerModelPickerProps = {
  t: TFunction;
  controller: ModelMenuController;
  modelLabel: string;
  thinkingLabel: string;
  thinkingLevel: string;
  /** The selected model asks for OpenAI's priority tier (ADR 0334). */
  fastMode?: boolean;
  selectedProviderId?: string;
  selectedModelId?: string;
  controlsBlocked: boolean;
  onCloseOtherMenus: () => void;
  rootActions?: ReactNode;
  /** Opens the Models settings destination; omitted where Settings is the host. */
  onOpenModelSettings?: () => void;
};

type SelectedModelEntry = {
  provider: ProviderPublic;
  providerDisplayName: string;
  model: ModelInfo;
  binding: ModelBinding;
};

/** Model picker + click-to-cycle thinking badge, laid out after the DriFox composer. */
export function ComposerModelPicker({
  t,
  controller,
  modelLabel,
  thinkingLabel,
  thinkingLevel,
  fastMode = false,
  selectedProviderId,
  selectedModelId,
  controlsBlocked,
  onCloseOtherMenus,
  rootActions,
  onOpenModelSettings,
}: ComposerModelPickerProps) {
  const {
    open,
    setOpen,
    sections,
    activeSection,
    sectionStep,
    selectSection,
    showSectionRail,
    paneRows,
    searching,
    query,
    setQuery,
    modelHighlight,
    setModelHighlight,
    modelSearchRef,
    modelListRef,
    modelGroups,
    recentEntries,
    thinkingMenuLevels,
    selectModel,
    commitThinkingLevel,
    onMenuKeyDown,
  } = controller;
  const [view, setView] = useState<"list" | "params">("list");
  useEffect(() => {
    if (!open) setView("list");
  }, [open]);

  const allGroups = controller.allModelGroups ?? modelGroups;
  let selectedEntry: SelectedModelEntry | null = null;
  if (selectedProviderId && selectedModelId) {
    const group = allGroups.find((entry) => entry.provider.id === selectedProviderId);
    const model = group?.models.find((entry) =>
      sameComposerModelId(entry.modelId, selectedModelId),
    );
    const binding = group && model
      ? composerModelBinding(group.provider, model.modelId)
      : undefined;
    if (group && model && binding) {
      selectedEntry = {
        provider: group.provider,
        providerDisplayName: group.providerDisplayName,
        model,
        binding,
      };
    }
  }
  const showParams = view === "params" && selectedEntry !== null;
  const collapsedGroups = controller.collapsedGroups ?? new Set<string>();
  const toggleProviderGroup = controller.toggleProviderGroup;
  const fastSuffix = fastMode ? ` · ${t("chat.fastModeBadge")}` : "";
  const providerIconSrc = selectedEntry
    ? providerIcon(
        [
          selectedEntry.provider.vendorKey,
          selectedEntry.provider.name,
          selectedEntry.providerDisplayName,
        ]
          .filter(Boolean)
          .join(" "),
      )
    : null;
  const nextLevel = nextThinkingLevel(thinkingMenuLevels, thinkingLevel);
  const openModelSettingsWithRequest = (target: ModelConfigRequestTarget) => {
    if (!onOpenModelSettings) return;
    setOpen(false);
    useModelConfigRequest.getState().request(target);
    onOpenModelSettings();
  };

  return (
    <>
      <AnchoredMenu
        className="composer-model-thinking"
        open={open}
        onClose={() => setOpen(false)}
        menuClassName={`composer-model-menu composer-model-thinking-menu ${showParams ? "is-params" : ""}`}
        label={`${t("chat.model")} ${t("chat.reasoningLevel")}`}
        role="menu"
        align="start"
        side="top"
        initialFocus="input"
        onMenuKeyDown={onMenuKeyDown}
        trigger={(ref) => (
          <TooltipButton
            ref={ref}
            type="button"
            className={`icon-btn composer-model-thinking-chip ${open ? "active" : ""}`}
            tooltip={`${modelLabel} · ${t("chat.reasoningLevel")}: ${thinkingLabel}${fastSuffix}`}
            ariaLabel={`${t("chat.model")}: ${modelLabel}. ${t("chat.reasoningLevel")}: ${thinkingLabel}${fastSuffix}`}
            aria-haspopup="menu"
            aria-expanded={open}
            disabled={controlsBlocked}
            onClick={() => {
              onCloseOtherMenus();
              if (!open) {
                setQuery("");
                setModelHighlight(-1);
              }
              setOpen((current) => !current);
            }}
          >
            <span className="composer-model-thinking-icon" aria-hidden="true">
              {providerIconSrc ? (
                <img
                  className="composer-model-thinking-provider-icon"
                  src={providerIconSrc}
                  alt=""
                  draggable={false}
                />
              ) : (
                <IconBot size={14} />
              )}
            </span>
            <span className="composer-model-thinking-model">{modelLabel}</span>
            {fastMode ? (
              <span className="composer-model-thinking-fast" aria-hidden="true">
                <IconZap size={12} />
              </span>
            ) : null}
            <IconChevronDown size={12} aria-hidden="true" className="composer-model-thinking-chevron" />
          </TooltipButton>
        )}
      >
        {showParams && selectedEntry ? (
          <ComposerModelParameters
            key={`${selectedEntry.provider.id}:${selectedEntry.model.modelId}`}
            provider={selectedEntry.provider}
            model={selectedEntry.model}
            binding={selectedEntry.binding}
            providerDisplayName={selectedEntry.providerDisplayName}
            modelDisplayName={composerModelDisplayName(
              selectedEntry.provider,
              selectedEntry.model.modelId,
            )}
            onBack={() => setView("list")}
            onClose={() => setOpen(false)}
          />
        ) : (
          <div
            className="composer-model-picker-root"
            onMouseMove={() => setModelHighlight(-1)}
            onMouseLeave={() => setModelHighlight(-1)}
          >
            {rootActions}
            <ComposerModelList
              t={t}
              query={query}
              setQuery={setQuery}
              modelSearchRef={modelSearchRef}
              modelListRef={modelListRef}
              modelGroups={modelGroups}
              modelHighlight={modelHighlight}
              setModelHighlight={setModelHighlight}
              selectedProviderId={selectedProviderId}
              selectedModelId={selectedModelId}
              selectModel={selectModel}
              searching={searching}
              sections={sections}
              activeSection={activeSection}
              sectionStep={sectionStep}
              selectSection={selectSection}
              showSectionRail={showSectionRail}
              paneRows={paneRows}
              recentEntries={recentEntries}
              collapsedGroups={collapsedGroups}
              toggleProviderGroup={toggleProviderGroup}
              onAddProvider={
                onOpenModelSettings
                  ? () => openModelSettingsWithRequest({ kind: "add" })
                  : undefined
              }
              onOpenModelParams={selectedEntry ? () => setView("params") : undefined}
              onEditProvider={
                onOpenModelSettings
                  ? (provider) =>
                      openModelSettingsWithRequest({ kind: "edit", providerId: provider.id })
                  : undefined
              }
              onClose={() => setOpen(false)}
            />
          </div>
        )}
      </AnchoredMenu>
      {thinkingMenuLevels.length > 1 ? (
        <TooltipButton
          type="button"
          className="composer-model-effort-cycle"
          tooltip={`${t("chat.cycleThinkingLevel")} · ${t("chat.reasoningLevel")}: ${thinkingLabel}`}
          ariaLabel={`${t("chat.cycleThinkingLevel")} · ${t("chat.reasoningLevel")}: ${thinkingLabel}`}
          disabled={controlsBlocked || !nextLevel}
          onClick={() => {
            if (!nextLevel) return;
            void commitThinkingLevel(nextLevel as Parameters<typeof commitThinkingLevel>[0]);
          }}
        >
          <span className="composer-model-effort-badge" data-level={thinkingLevel}>
            {thinkingLabel}
          </span>
        </TooltipButton>
      ) : null}
    </>
  );
}

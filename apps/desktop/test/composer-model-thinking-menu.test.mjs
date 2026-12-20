import { readComposerModule } from "./helpers/source-contracts.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { loadStyles } from "./helpers/styles.mjs";
import { slotSsr } from "./helpers/slot-ssr.mjs";

const [modelMenuSource, pickerSource] = await Promise.all([
  readComposerModule("hooks/useComposerModelMenu.ts"),
  readComposerModule("ComposerModelPicker.tsx"),
]);
const listSource = await readComposerModule("ComposerModelList.tsx");
const composerSource = `${modelMenuSource}\n${pickerSource}\n${listSource}`;
const stylesSource = await loadStyles();

test("model picker is one DriFox-style grouped sheet anchored from its left edge", () => {
  assert.doesNotMatch(composerSource, /ComposerMenuView|composer-menu-back|showView|otherModelsExpanded/);
  assert.match(pickerSource, /<ComposerModelList/);
  assert.match(pickerSource, /menuClassName=\{\`composer-model-menu composer-model-thinking-menu \$\{showParams \? "is-params" : ""\}\`\}/);
  assert.match(pickerSource, /align="start"/);
  assert.doesNotMatch(pickerSource, /has-rail|composer-model-rail|showSectionRail \?/);
  assert.doesNotMatch(listSource, /composer-model-rail|composer-model-pane/);
  assert.match(listSource, /className="composer-model-picker-provider-fold"/);
  assert.match(listSource, /aria-expanded=\{!collapsed\}/);
  assert.match(listSource, /className="composer-model-picker-provider-head"/);
  assert.match(listSource, /className="composer-model-picker-rows"/);
  assert.match(listSource, /composer-model-picker-price/);
  assert.match(listSource, /chat\.chooseModel/);
  assert.match(listSource, /chat\.modelColumnInput/);
  assert.match(listSource, /chat\.modelColumnOutput/);
  assert.match(listSource, /chat\.modelColumnCacheRead/);
  assert.match(listSource, /chat\.modelColumnCapabilities/);
  assert.match(listSource, /chat\.thinkingCapability/);
  assert.match(listSource, /chat\.effortCapability/);
  assert.match(listSource, /chat\.multimodalCapability/);
  assert.match(listSource, /className="composer-model-picker-foot"/);
  assert.match(listSource, /chat\.searchModelsOrProviders/);
  assert.match(listSource, /onClick=\{\(\) => toggleProviderGroup\?\.\(group\.provider\.id\)\}/);
  assert.match(modelMenuSource, /collapsedGroups/);
  assert.match(modelMenuSource, /toggleProviderGroup/);
  assert.match(stylesSource, /\.composer-model-thinking-menu\s*\{[\s\S]*?width:\s*min\(620px,\s*calc\(100vw - 24px\)\)/);
  assert.match(stylesSource, /\.composer-model-thinking-menu\.is-open\s*\{[\s\S]*?transform-origin:\s*bottom left/);
  assert.match(stylesSource, /\.composer-model-picker-head,\n\.composer-model-picker-row\s*\{[\s\S]*?grid-template-columns:/);
  assert.match(stylesSource, /\.composer-model-picker-provider-head\s*\{[\s\S]*?position:\s*sticky;[\s\S]*?top:\s*0/);
  assert.match(stylesSource, /\.composer-model-picker-body\s*\{[\s\S]*?overflow-y:\s*auto/);
  assert.match(stylesSource, /\.composer-model-picker-price\s*\{[\s\S]*?font-variant-numeric:\s*tabular-nums/);
});

test("Escape clears a search before it closes the menu", () => {
  assert.match(
    modelMenuSource,
    /if \(event\.key === "Escape"\) \{\s*event\.preventDefault\(\);[\s\S]*?if \(query && event\.target instanceof HTMLInputElement\) \{\s*setQuery\(""\);\s*[\s\S]*?return;\s*\}\s*setOpen\(false\);/,
  );
  assert.match(listSource, /className="composer-model-search-clear"/);
  assert.match(listSource, /aria-label=\{t\("settings\.clearSearch"\)\}/);
});

test("model selection does not itself record usage", () => {
  assert.doesNotMatch(modelMenuSource, /rememberModel/);
  assert.match(modelMenuSource, /setSection\(null\)/);
});

test("switching models adopts the target default without resetting same-model overrides", () => {
  assert.match(modelMenuSource, /const selectedSameModel =\s*activeSessionId &&\s*candidate\.id === provider\?\.id &&\s*sameComposerModelId\(modelId \?\? "", nextModelId\);/);
  assert.match(
    modelMenuSource,
    /const nextThinkingLevel = selectedSameModel\s*\?\s*thinkingLevelForProvider\(nextModelProvider, thinkingLevel\)[\s\S]*?initialThinkingLevelForBinding\(\s*nextBinding,\s*nextModelProvider\?\.supportedThinkingLevels,\s*\)[\s\S]*?initialThinkingLevelForUnmatchedModel\(\s*nextBinding,\s*nextModelProvider\?\.supportedThinkingLevels,\s*\)/,
  );
});

test("the thinking badge is a separate click-to-cycle control", async (t) => {
  assert.doesNotMatch(pickerSource, /ThinkingLevelSlider/);
  assert.match(pickerSource, /className="composer-model-effort-cycle"/);
  assert.match(pickerSource, /className="composer-model-effort-badge" data-level=\{thinkingLevel\}/);
  assert.match(pickerSource, /nextThinkingLevel\(thinkingMenuLevels, thinkingLevel\)/);
  assert.match(pickerSource, /commitThinkingLevel\(nextLevel/);
  assert.match(pickerSource, /thinkingMenuLevels\.length > 1/);
  assert.match(stylesSource, /\.composer-model-effort-badge\s*\{[\s\S]*?border-radius:\s*var\(--radius-full\)/);
  assert.match(stylesSource, /\.composer-model-effort-badge\[data-level="omit"\]/);

  const ssr = await slotSsr(t);
  const { nextThinkingLevel } = await ssr.load("/src/features/chat/composer/ComposerModelPicker.tsx");
  assert.equal(nextThinkingLevel(["omit", "low", "medium", "high", "max"], "low"), "medium");
  assert.equal(nextThinkingLevel(["omit", "low", "medium", "high", "max"], "max"), "omit");
  assert.equal(nextThinkingLevel(["omit"], "omit"), "omit");
  assert.equal(nextThinkingLevel([], "low"), null);
});

test("opening the picker preloads model metadata", () => {
  assert.match(
    modelMenuSource,
    /useEffect\(\(\) => \{\n    if \(!open\) return;\n    for \(const candidate of providers\)\s*\{/,
  );
  assert.match(modelMenuSource, /void loadProviderModels\(candidate\.id\);/);
  assert.match(modelMenuSource, /\}, \[loadProviderModels, open, providers\]\);/);
});

test("the picker keeps its accessible trigger, rows and menu surface", () => {
  assert.match(pickerSource, /aria-haspopup="menu"/);
  assert.match(pickerSource, /aria-expanded=\{open\}/);
  assert.match(listSource, /role="menuitemradio"/);
  assert.match(listSource, /aria-checked=\{active\}/);
  assert.match(modelMenuSource, /event\.key === "Escape"/);
  assert.match(stylesSource, /\.composer-model-menu\s*\{[\s\S]*?position:\s*fixed;/);
  assert.match(stylesSource, /\.composer-model-thinking-icon\s*\{[\s\S]*?display:\s*inline-flex;/);
  assert.match(pickerSource, /providerIcon\(/);
  assert.match(pickerSource, /composer-model-thinking-provider-icon/);
  assert.match(stylesSource, /@media \(prefers-reduced-motion: reduce\)/);
});

test("model groups use the account-aware display name", () => {
  assert.match(modelMenuSource, /providerDisplayName: providerDisplayName\(candidate\)/);
  assert.match(modelMenuSource, /providerSearchText: providerSearchText\(candidate\)/);
  assert.match(listSource, /\{group\.providerDisplayName\}/);
  assert.match(listSource, /aria-label=\{group\.providerDisplayName\}/);
  assert.match(listSource, /import \{ ServiceMonogram \} from "\.\.\/\.\.\/\.\.\/components\/settings\/ServiceMonogram"/);
  assert.match(listSource, /<ServiceMonogram name=\{group\.providerDisplayName\} \/>/);
  assert.doesNotMatch(listSource, /providerInitial/);
});

test("Composer preserves aliases and marks capability icons", async () => {
  const chipSource = await readFile(new URL("../src/components/Composer.tsx", import.meta.url), "utf8");
  assert.match(chipSource, /composerModelDisplayName\(provider, modelId\)/);
  assert.doesNotMatch(listSource, /const optionTitle = model\.modelId/);
  assert.doesNotMatch(listSource, /title=\{optionTitle\}/);
  assert.doesNotMatch(listSource, /title=\{info\}/);
  assert.match(
    listSource,
    /<Tooltip\s+label=\{info\}[\s\S]*?tooltipClassName="ui-tooltip-help"[\s\S]*?focusable=\{false\}/,
  );
  assert.match(listSource, /sameComposerModelId\(selectedModelId \?\? "", model\.modelId\)/);
  assert.match(listSource, /\?\.alias\?\.trim\(\)/);
  assert.match(listSource, /\{alias \|\| optionDisplayName\}/);
  assert.match(listSource, /composer-model-label \$\{alias \? "is-alias" : ""\}/);
  assert.match(listSource, /IconSparkles size=\{12\}/);
  assert.match(listSource, /IconActivity size=\{12\}/);
  assert.match(listSource, /IconImage size=\{12\}/);
  assert.match(listSource, /chat\.thinkingCapability/);
  assert.match(listSource, /chat\.effortCapability/);
  assert.match(listSource, /chat\.multimodalCapability/);
  assert.match(modelMenuSource, /modelId: nextModelId/);
  assert.match(modelMenuSource, /sameComposerModelId\(entry\.id, nextModelId\)/);
  assert.match(modelMenuSource, /sameComposerModelId\(entry\.model\.modelId, modelId \?\? ""\)/);
});

test("reasoning projection uses the selected exact catalog row and binding", async () => {
  const source = await readComposerModule("model.ts");
  assert.match(source, /sameComposerModelId\(candidate\.modelId, modelId\)/);
  assert.match(source, /sameComposerModelId\(candidate\.id, modelId\)/);
});

test("a model row stays on one line and truncates a name that outgrows it", () => {
  assert.match(
    stylesSource,
    /\.composer-model-picker-row \.composer-model-label\s*\{[^}]*overflow:\s*hidden;[^}]*text-overflow:\s*ellipsis;[^}]*white-space:\s*nowrap;/,
  );
  assert.match(stylesSource, /\.composer-model-picker-cell-name\s*\{[\s\S]*?overflow:\s*hidden/);
  assert.doesNotMatch(stylesSource, /\.composer-model-full-id/);
  assert.doesNotMatch(stylesSource, /\.composer-model-display-name/);
});

test("the Composer model menu links to Models settings and closes on the way out", async () => {
  const toolbarSource = await readComposerModule("ComposerToolbar.tsx");
  assert.match(toolbarSource, /onOpenModelSettings=\{\(\) => useAppStore\.getState\(\)\.setSettingsTab\("agent"\)\}/);
  assert.match(pickerSource, /useModelConfigRequest\.getState\(\)\.request\(target\)/);
  assert.match(pickerSource, /const openModelSettingsWithRequest = \(target: ModelConfigRequestTarget\) =>/);
  assert.match(pickerSource, /setOpen\(false\);[\s\S]*?onOpenModelSettings\(\)/);
  assert.match(listSource, /className="composer-model-picker-action"/);
  assert.match(listSource, /t\("settings\.modelParams"\)/);
  assert.match(listSource, /t\("settings\.addProvider"\)/);
});

test("footer new opens the provider list, edit opens that provider editor, sliders open model parameters", async () => {
  const paramsSource = await readComposerModule("ComposerModelParameters.tsx");
  const requestSource = await readFile(
    new URL("../src/features/settings/model-config-request.ts", import.meta.url),
    "utf8",
  );
  const modelConfigSource = await readFile(
    new URL("../src/components/settings/ModelConfigPage.tsx", import.meta.url),
    "utf8",
  );
  // Footer plus opens the Add Service flow; sliders switch to the in-picker params page.
  assert.match(pickerSource, /onAddProvider=\{[\s\S]*?openModelSettingsWithRequest\(\{ kind: "add" \}\)/);
  assert.match(pickerSource, /onOpenModelParams=\{selectedEntry \? \(\) => setView\("params"\) : undefined\}/);
  assert.match(listSource, /onClick=\{onAddProvider\}/);
  assert.match(listSource, /onClick=\{onOpenModelParams\}/);
  // The provider group edit pencil enters that exact provider's inline editor.
  assert.match(listSource, /onClick=\{\(\) => onEditProvider\(group\.provider\)\}/);
  assert.match(pickerSource, /kind: "edit", providerId: provider\.id/);
  assert.match(requestSource, /export type ModelConfigRequestTarget/);
  assert.match(requestSource, /\{ kind: "add" \}/);
  assert.match(requestSource, /\{ kind: "edit"; providerId: string \}/);
  assert.match(modelConfigSource, /useModelConfigRequest/);
  assert.match(modelConfigSource, /modelConfigRequest\.kind === "edit"/);
  assert.match(modelConfigSource, /modelConfigRequest\.kind === "add"/);
  assert.match(modelConfigSource, /if \(modelConfigRequest\.kind === "add"\) \{\s*setSetupFor\(""\);/);
  assert.match(modelConfigSource, /setSetupFor\(exists \? modelConfigRequest\.providerId : null\)/);
  assert.match(modelConfigSource, /useModelConfigRequest\.getState\(\)\.clear\(\)/);
  // Parameters page reuses the provider model configuration fields and auto-saves.
  assert.match(pickerSource, /<ComposerModelParameters/);
  assert.match(paramsSource, /ModelAdvancedSettings/);
  assert.match(paramsSource, /binding=\{draft\}/);
  assert.match(paramsSource, /updateBinding=\{updateBinding\}/);
  assert.match(paramsSource, /\.updateProvider\(\{ id: currentProvider\.id, models \}\)/);
  assert.match(paramsSource, /settings\.autoSaveHint/);
  assert.match(paramsSource, /settings\.modelParams/);
  assert.match(paramsSource, /settings\.back/);
  assert.match(paramsSource, /dirtyRef\.current/);
  assert.match(stylesSource, /\.composer-model-thinking-menu\.is-params\s*\{[\s\S]*?width:\s*min\(560px/);
  assert.match(stylesSource, /\.composer-model-params-body\s*\{[\s\S]*?overflow-y:\s*auto/);
  assert.match(stylesSource, /\.composer-model-params-back\s*\{[\s\S]*?transition:[^;]*var\(--motion-duration-fast\)/);
});

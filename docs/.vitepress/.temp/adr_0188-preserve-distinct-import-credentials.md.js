import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0188: Preserve distinct credentials during model configuration import","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0188-preserve-distinct-import-credentials.md","filePath":"adr/0188-preserve-distinct-import-credentials.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0188-preserve-distinct-import-credentials.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0188-preserve-distinct-credentials-during-model-configuration-import" tabindex="-1">ADR 0188: Preserve distinct credentials during model configuration import <a class="header-anchor" href="#adr-0188-preserve-distinct-credentials-during-model-configuration-import" aria-label="Permalink to &quot;ADR 0188: Preserve distinct credentials during model configuration import&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-08</li><li>Related: D342, D351, ADR 0179, E2E-209</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>CC Switch can keep several named profiles for one gateway endpoint with different API keys, for separate accounts or quotas. The original import idempotence rule treated normalized endpoint and API style as the whole identity, so importing a selection created the first profile and silently skipped the rest. The renderer still must not receive raw credentials, and re-importing the same profile must stay idempotent.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>An imported provider matches an existing one only when its normalized endpoint, API style, and credential all match. Profiles with different keys at one endpoint become independent provider rows that stay separately selectable in the Composer model menu, while Electron main resolves existing keys through the host secret boundary so raw values stay in main-process memory and never enter scan results, renderer state, logs, or provider metadata. A no-credential candidate matches only another no-credential provider at the same endpoint and style, and OAuth-only credentials never match an API-key candidate. The live-tool-versus-CC Switch scan applies the same rule, and no host protocol or storage schema version changes.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Several CC Switch profiles for one gateway import in a single run, while an unchanged profile still reports as skipped.</li><li>A changed source key creates a new row instead of overwriting the working account.</li><li>Matching by display name or updating an existing row would lose or overwrite credentials, so neither is used.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0188-preserve-distinct-import-credentials.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0188PreserveDistinctImportCredentials = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0188PreserveDistinctImportCredentials as default
};

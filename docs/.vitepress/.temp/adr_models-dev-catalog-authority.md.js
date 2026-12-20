import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: models.dev owns published model metadata","description":"","frontmatter":{},"headers":[],"relativePath":"adr/models-dev-catalog-authority.md","filePath":"adr/models-dev-catalog-authority.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/models-dev-catalog-authority.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-models-dev-owns-published-model-metadata" tabindex="-1">ADR: models.dev owns published model metadata <a class="header-anchor" href="#adr-models-dev-owns-published-model-metadata" aria-label="Permalink to &quot;ADR: models.dev owns published model metadata&quot;">​</a></h1><ul><li>Status: Accepted for implementation; supersedes <code>pi-ai-core-0991-authority.md</code></li><li>Date: 2026-10-02</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Displayed and effective chat limits came from the pinned pi-ai catalog, where sibling models share adapter defaults even when the selected model&#39;s published record differs. A reviewed models.dev snapshot and matching logic already exist.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>models.dev is the source of published chat model limits, modalities, reasoning metadata, names, and prices, and the resolver prefers the selected publisher before a safe unambiguous match and otherwise keeps the generic shape. OAuth endpoints stay authoritative for which model IDs an account may use, and each returned ID is enriched from models.dev instead of copying values from a pi-ai sibling, while explicit per-account binding overrides are preserved. pi-ai keeps provider discovery and identity, OAuth and transport, and typed non-chat operations.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Published limits follow the models.dev record across Settings, context budgeting, and runtime launch; a missing or ambiguous record stays generic.</li><li>No credentials reach models.dev, and no stored data, protocol, or schema changes.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep pi-ai as authority: can apply the wrong model&#39;s context window.</li><li>Browse models.dev as the model list: exposes models an endpoint does not serve.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/models-dev-catalog-authority.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const modelsDevCatalogAuthority = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  modelsDevCatalogAuthority as default
};

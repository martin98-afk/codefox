import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0012: Universal provider/model coverage via pi-ai + OpenAI-compatible extensibility","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0012-universal-provider-model-coverage.md","filePath":"adr/0012-universal-provider-model-coverage.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0012-universal-provider-model-coverage.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0012-universal-provider-model-coverage-via-pi-ai-openai-compatible-extensibility" tabindex="-1">ADR 0012: Universal provider/model coverage via pi-ai + OpenAI-compatible extensibility <a class="header-anchor" href="#adr-0012-universal-provider-model-coverage-via-pi-ai-openai-compatible-extensibility" aria-label="Permalink to &quot;ADR 0012: Universal provider/model coverage via pi-ai + OpenAI-compatible extensibility&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-25</li><li>Related: <code>docs/spec/03-runtime/11-provider-model-system.md</code></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Providers must cover market vendors and models broadly rather than a small fixed set, but maintaining every vendor SDK in-house is unrealistic. pi-ai already abstracts many providers, and most long-tail vendors expose OpenAI-compatible APIs.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Use pi-ai as the native multi-provider engine and treat OpenAI-compatible endpoints as first-class. Ship a refreshable model catalog plus user-defined model ids, do not enforce a closed allowlist, and show major vendors as UI presets while allowing arbitrary custom endpoints.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Broad coverage with manageable scope; gateways and local model servers use the same path.</li><li>Capability quality varies by vendor, and metadata for obscure models may be incomplete or stale.</li><li>Adding a vendor usually needs provider metadata only, not an app change.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Fixed list of a few top vendors — rejected: fails the coverage requirement.</li><li>Reimplement every vendor SDK in-house — rejected: duplicates pi-ai and is expensive to maintain.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0012-universal-provider-model-coverage.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0012UniversalProviderModelCoverage = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0012UniversalProviderModelCoverage as default
};

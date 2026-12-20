import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0295: Session thinking-parameter omission","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0295-session-thinking-parameter-omission.md","filePath":"adr/0295-session-thinking-parameter-omission.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0295-session-thinking-parameter-omission.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0295-session-thinking-parameter-omission" tabindex="-1">ADR 0295: Session thinking-parameter omission <a class="header-anchor" href="#adr-0295-session-thinking-parameter-omission" aria-label="Permalink to &quot;ADR 0295: Session thinking-parameter omission&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-20</li><li>Amends: ADR 0194, ADR 0144, ADR 0221</li><li>Related: D456</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Subagents already offer <code>thinkingLevel: omit</code> (ADR 0194): bookkeeping stays <code>off</code> while the request uses the low-level provider stream, so no thinking override is synthesized. Sessions accepted only the canonical levels, yet explicit <code>off</code> is not equivalent to omission because adapters serialize it as <code>reasoning_effort: &quot;none&quot;</code> or <code>thinking: disabled</code>, and users wanted that third choice on the Composer reasoning menu.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>A session <code>thinkingLevel</code> may persist <code>omit</code> alongside the seven canonical levels, while binding <code>thinkingLevels</code> and catalog capability lists stay canonical: <code>omit</code> is a client selector, not a published capability. The Composer reasoning menu prepends <code>omit</code> whenever the selected model exposes at least one enabled canonical level and stays <code>off</code>-only for non-reasoning models, runtime clamping preserves <code>omit</code> on a reasoning model and maps it to <code>off</code> otherwise, and the parent stream uses the same low-level path as subagents (<code>thinkingLevelMap.off = null</code>). Schema v19 rebuilds <code>sessions</code> so the CHECK includes <code>omit</code>, the handshake version is unchanged, and Settings <code>defaultThinkingLevel</code> accepts <code>omit</code> when the binding enables any canonical reasoning level.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Composer can leave the adapter&#39;s default thinking behavior in control without disabling thinking.</li><li>Existing sessions keep their stored canonical levels, and a subagent inheriting a parent <code>omit</code> continues to omit.</li><li>A reasoning model&#39;s Settings default can be <code>omit</code>, which new sessions inherit.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0295-session-thinking-parameter-omission.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0295SessionThinkingParameterOmission = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0295SessionThinkingParameterOmission as default
};

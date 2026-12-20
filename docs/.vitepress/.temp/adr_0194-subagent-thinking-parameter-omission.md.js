import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0194: Optional subagent thinking override","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0194-subagent-thinking-parameter-omission.md","filePath":"adr/0194-subagent-thinking-parameter-omission.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0194-subagent-thinking-parameter-omission.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0194-optional-subagent-thinking-override" tabindex="-1">ADR 0194: Optional subagent thinking override <a class="header-anchor" href="#adr-0194-optional-subagent-thinking-override" aria-label="Permalink to &quot;ADR 0194: Optional subagent thinking override&quot;">​</a></h1><ul><li>Status: Accepted for implementation</li><li>Date: 2026-09-09</li><li>Related: D356, E2E-203, ADR 0062, ADR 0063, ADR 0144</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The subagent editor offered inheritance and explicit thinking levels but no way to leave the provider default untouched, because the provider-neutral stream path translates the agent <code>off</code> state into an explicit provider setting.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Subagent frontmatter and input accept <code>thinkingLevel: omit</code> alongside the empty inherit value and the seven canonical levels, scoped to subagents only. The runtime represents <code>omit</code> as the bookkeeping <code>off</code> state but sends the provider request through pi-ai&#39;s low-level stream so no thinking override is synthesized, while explicit <code>off</code> keeps the simple stream path. The value is additive and needs no migration or protocol bump.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users can tell inherit, explicit off, and no provider override apart.</li><li>Existing definitions remain valid and behave unchanged.</li><li>Provider adapters decide their own default when a subagent selects <code>omit</code>.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0194-subagent-thinking-parameter-omission.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0194SubagentThinkingParameterOmission = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0194SubagentThinkingParameterOmission as default
};

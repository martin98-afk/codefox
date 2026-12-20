import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0221: Render Canonical Thinking-Level Values Without Translation","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0221-canonical-thinking-level-values.md","filePath":"adr/0221-canonical-thinking-level-values.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0221-canonical-thinking-level-values.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0221-render-canonical-thinking-level-values-without-translation" tabindex="-1">ADR 0221: Render Canonical Thinking-Level Values Without Translation <a class="header-anchor" href="#adr-0221-render-canonical-thinking-level-values-without-translation" aria-label="Permalink to &quot;ADR 0221: Render Canonical Thinking-Level Values Without Translation&quot;">​</a></h1><ul><li>Status: Accepted; amends D369 and ADR 0202</li><li>Date: 2026-09-11</li><li>Related: D369, ADR 0202</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Thinking levels are protocol values shared by provider bindings, session configuration, runtime results, and model metadata, yet the renderer translated them in the Composer, model configuration, and delegation cards, so a stable technical value varied with the applied locale.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Composer, model-configuration, and delegation surfaces render the canonical values <code>off</code>, <code>minimal</code>, <code>low</code>, <code>medium</code>, <code>high</code>, <code>xhigh</code>, and <code>max</code> as-is: they are not locale catalog entries, their localized labels are removed from every shipped catalog, and <code>off</code> and <code>omit</code> remain omitted from delegation captions per ADR 0202. This changes presentation only; effective metadata, clamping, provider requests, protocol, and storage are unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Users see the same unambiguous value in every locale, comparable with configuration and diagnostics, and the lower-case values keep their canonical wire and storage representation.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0221-canonical-thinking-level-values.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0221CanonicalThinkingLevelValues = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0221CanonicalThinkingLevelValues as default
};

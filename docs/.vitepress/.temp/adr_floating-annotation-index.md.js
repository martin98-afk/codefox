import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR floating-annotation-index: Floating Annotation Index and Source Locations","description":"","frontmatter":{},"headers":[],"relativePath":"adr/floating-annotation-index.md","filePath":"adr/floating-annotation-index.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/floating-annotation-index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-floating-annotation-index-floating-annotation-index-and-source-locations" tabindex="-1">ADR floating-annotation-index: Floating Annotation Index and Source Locations <a class="header-anchor" href="#adr-floating-annotation-index-floating-annotation-index-and-source-locations" aria-label="Permalink to &quot;ADR floating-annotation-index: Floating Annotation Index and Source Locations&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0268</li><li>Date: 2026-09-12</li><li>Related: D209, D261, D301, D-LOCAL-response-annotations, D-LOCAL-selection-overlay, ADR response-annotations</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A composer-only attachment list did not show where selections were made, and inserting marker text into Markdown had already broken words, selections, and formulas.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>One floating annotation index above the composer in the visible transcript pane listed numbered excerpts with comments, locate, edit, remove, and clear-all controls in the same one-based order as source badges and the prompt payload, with each saved resolvable selection highlighted by a non-interactive overlay outside the answer DOM. A renderer-only optional anchor stored start and end offsets plus exact answer text, excluding code chrome, KaTeX&#39;s duplicate MathML, and citation markers, relocating a shifted selection only when its exact text was unique, and deduplication keyed on source row, excerpt, and offsets so equal words at distinct locations stayed separate. Protocol v11 and schema v15 were preserved.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Selections were locatable from one panel instead of a composer list.</li><li>ADR 0268 retired the surface; the stored anchor fields stay readable.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/floating-annotation-index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const floatingAnnotationIndex = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  floatingAnnotationIndex as default
};

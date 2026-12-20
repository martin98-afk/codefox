import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0229: Press-and-move project title reorder","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0229-press-and-move-project-title-reorder.md","filePath":"adr/0229-press-and-move-project-title-reorder.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0229-press-and-move-project-title-reorder.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0229-press-and-move-project-title-reorder" tabindex="-1">ADR 0229: Press-and-move project title reorder <a class="header-anchor" href="#adr-0229-press-and-move-project-title-reorder" aria-label="Permalink to &quot;ADR 0229: Press-and-move project title reorder&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-11</li><li>Amends: <a href="./0228-long-press-project-title-reorder">ADR 0228</a></li><li>Related: <a href="./../spec/08-meta/decisions-log">D403</a> · E2E-253</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0228 armed the reorder drag after a still press, a mobile long-press pattern that makes desktop sidebar reordering feel slower than product lists that drag on immediate movement.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The project title stays the reorder control with no grip, and pointer disambiguation is movement instead of time. A pressed mouse or pen that moves arms the drag; a click without qualifying movement still selects the project and toggles collapse; touch presses never reorder, so one-finger panning scrolls. An insertion line shows before/after placement from the pointer&#39;s vertical midpoint, Escape cancels, and persistence and pin/archive buckets are unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Reorder reads as press, move, drop, like common sidebar lists.</li><li>Touch scrolling survives an accidental pan on a title.</li><li>The still-press contract in ADR 0228 is replaced.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0229-press-and-move-project-title-reorder.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0229PressAndMoveProjectTitleReorder = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0229PressAndMoveProjectTitleReorder as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0228: Long-press the project title to reorder","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0228-long-press-project-title-reorder.md","filePath":"adr/0228-long-press-project-title-reorder.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0228-long-press-project-title-reorder.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0228-long-press-the-project-title-to-reorder" tabindex="-1">ADR 0228: Long-press the project title to reorder <a class="header-anchor" href="#adr-0228-long-press-the-project-title-to-reorder" aria-label="Permalink to &quot;ADR 0228: Long-press the project title to reorder&quot;">​</a></h1><ul><li>Status: Accepted (amended by ADR 0229)</li><li>Date: 2026-09-11</li><li>Related: D402, ADR 0227, E2E-253</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0227 put renderer-local manual project order behind a hover/focus grip that took a leading column, stayed hidden until hover, and made reordering a second control beside the title.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Retained groups render no reorder grip, and the title is the reorder control: a still press arms a pointer reorder, movement before the delay cancels it so a click still activates the project, an armed move highlights another group in the same pinned or archived bucket, release inserts before or after by vertical midpoint, and Escape cancels without writing order. ArrowUp/ArrowDown on the focused title stays the keyboard path, and persistence keeps contiguous normalized-path <code>order</code> values with <code>projectSort: &quot;manual&quot;</code> in renderer-local sidebar preferences.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Reorder needs no dedicated handle, and long-press disambiguates a title that also clicks.</li><li>Keyboard users keep ArrowUp/ArrowDown on the same title button.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0228-long-press-project-title-reorder.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0228LongPressProjectTitleReorder = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0228LongPressProjectTitleReorder as default
};

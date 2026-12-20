import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0150: Inline SVG empty-home agent mark","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0150-inline-svg-empty-home-agent-mark.md","filePath":"adr/0150-inline-svg-empty-home-agent-mark.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0150-inline-svg-empty-home-agent-mark.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0150-inline-svg-empty-home-agent-mark" tabindex="-1">ADR 0150: Inline SVG empty-home agent mark <a class="header-anchor" href="#adr-0150-inline-svg-empty-home-agent-mark" aria-label="Permalink to &quot;ADR 0150: Inline SVG empty-home agent mark&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0152</li><li>Date: 2026-09-04</li><li>Related: D291</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The empty-home hero used a randomized raster sprite atlas whose discrete frames and hover-accelerated playback read as loud in the conversation area.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Replace the atlas with a decorative inline SVG agent mark in the existing 100px slot: a slowly rotating orbit and signal point, a breathing core, and occasional blinks, all deterministic and frozen under <code>prefers-reduced-motion: reduce</code>.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Superseded by ADR 0152, which made eight-frame GIF artwork the empty-home mark. The component kept no atlas, random selection, timer, or hover state.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0150-inline-svg-empty-home-agent-mark.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0150InlineSvgEmptyHomeAgentMark = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0150InlineSvgEmptyHomeAgentMark as default
};

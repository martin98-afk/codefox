import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0146: Assign outer and inner work-panel resize ownership by boundary","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0146-separate-work-panel-and-chat-resize-ownership.md","filePath":"adr/0146-separate-work-panel-and-chat-resize-ownership.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0146-separate-work-panel-and-chat-resize-ownership.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0146-assign-outer-and-inner-work-panel-resize-ownership-by-boundary" tabindex="-1">ADR 0146: Assign outer and inner work-panel resize ownership by boundary <a class="header-anchor" href="#adr-0146-assign-outer-and-inner-work-panel-resize-ownership-by-boundary" aria-label="Permalink to &quot;ADR 0146: Assign outer and inner work-panel resize ownership by boundary&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0151</li><li>Date: 2026-09-02</li><li>Related: ADR 0122, ADR 0132</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The visible work panel is an in-flow right column backed by a native width reservation. Giving its renderer divider and the native window&#39;s right edge the same dimension made it impossible to adjust the panel or the conversation alone.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>With the panel open, the outer native right edge owned the panel target: Main kept the base conversation width fixed, previewed the bounded <code>244..720px</code> panel target to the renderer, and committed it once the native resize stream settled. The inner renderer divider owned the base conversation width through the bounded <code>window/setWorkPanelChatWidth({width})</code> target-state channel (<code>1040..10000px</code>), preserving the active panel reservation, serializing requests, and re-sending the press-time target on cancellation. Left and non-right edges kept their existing base-window behavior, and ADR 0151 superseded the split.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0146-separate-work-panel-and-chat-resize-ownership.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0146SeparateWorkPanelAndChatResizeOwnership = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0146SeparateWorkPanelAndChatResizeOwnership as default
};

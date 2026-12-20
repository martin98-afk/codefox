import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0122: Reserve native width while the work panel is visible","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0122-reserve-native-width-while-work-panel-visible.md","filePath":"adr/0122-reserve-native-width-while-work-panel-visible.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0122-reserve-native-width-while-work-panel-visible.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0122-reserve-native-width-while-the-work-panel-is-visible" tabindex="-1">ADR 0122: Reserve native width while the work panel is visible <a class="header-anchor" href="#adr-0122-reserve-native-width-while-the-work-panel-is-visible" aria-label="Permalink to &quot;ADR 0122: Reserve native width while the work panel is visible&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0151</li><li>Date: 2026-08-25</li><li>Related: D255</li><li>Supersedes: ADR 0033; restores the native-reservation behavior from ADR 0032</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The work panel rendered correctly as an in-flow flex sibling, but the renderer requested a native reservation of zero in every state, so a collapsed panel left the window at its larger size and chat expanded into the released column.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Request a native reservation equal to the panel&#39;s committed width through <code>window/setWorkPanelReservation</code> before showing it opened, keep the panel mounted through its exit animation, then request zero width and unmount only after the request succeeds. The Browser <code>WebContentsView</code> kept being positioned from the renderer-measured panel rectangle, and Main kept capping the added width on a constrained work area.</p><p>ADR 0151 supersedes this record and owns current work panel sizing.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0122-reserve-native-width-while-work-panel-visible.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0122ReserveNativeWidthWhileWorkPanelVisible = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0122ReserveNativeWidthWhileWorkPanelVisible as default
};

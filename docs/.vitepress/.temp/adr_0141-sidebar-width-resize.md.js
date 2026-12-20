import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0141: Make Expanded Sidebar Width User-Resizable","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0141-sidebar-width-resize.md","filePath":"adr/0141-sidebar-width-resize.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0141-sidebar-width-resize.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0141-make-expanded-sidebar-width-user-resizable" tabindex="-1">ADR 0141: Make Expanded Sidebar Width User-Resizable <a class="header-anchor" href="#adr-0141-make-expanded-sidebar-width-user-resizable" aria-label="Permalink to &quot;ADR 0141: Make Expanded Sidebar Width User-Resizable&quot;">​</a></h1><ul><li>Status: Accepted (amended by <a href="./0290-resizable-sidebar-collapse-threshold">ADR 0290</a>)</li><li>Date: 2026-09-01</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A fixed expanded sidebar width makes long project names and session titles hard to inspect, while a permanently wider sidebar wastes space in compact workspaces.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The expanded sidebar exposes a resize handle on its right edge: pointer motion previews a clamped width while the main pane reflows, only pointer release persists it in the sidebar renderer preference storage, and the handle is an ARIA vertical separator with arrow, Home, and End steps where Escape or cancellation restores the pointer-down width.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users pick a comfortable width without touching native window bounds, and the renderer stays the sole owner so no IPC contract is added.</li><li>Collapsing preserves the preferred width.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>A second resize channel from the native window: rejected, the sidebar is an in-flow renderer column that should only reflow the main pane.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0141-sidebar-width-resize.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0141SidebarWidthResize = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0141SidebarWidthResize as default
};

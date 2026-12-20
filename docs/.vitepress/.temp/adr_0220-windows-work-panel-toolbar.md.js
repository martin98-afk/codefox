import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0220: Keep Windows Work-Panel Chrome Single-Purpose","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0220-windows-work-panel-toolbar.md","filePath":"adr/0220-windows-work-panel-toolbar.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0220-windows-work-panel-toolbar.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0220-keep-windows-work-panel-chrome-single-purpose" tabindex="-1">ADR 0220: Keep Windows Work-Panel Chrome Single-Purpose <a class="header-anchor" href="#adr-0220-keep-windows-work-panel-chrome-single-purpose" aria-label="Permalink to &quot;ADR 0220: Keep Windows Work-Panel Chrome Single-Purpose&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-11</li><li>Deciders: PI-Desktop desktop UI maintainers</li><li>Amends: D154, D357, ADR 0195</li><li>Related: <a href="./../spec/04-ux/01-ui-ia">01-ui-ia</a> · <a href="./../spec/04-ux/07-ui-design-system">07-ui-design-system</a> · <a href="./../spec/04-ux/08-component-spec">08-component-spec</a> · <a href="./../spec/04-ux/09-interaction-patterns">09-interaction-patterns</a> · E2E-067</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>On Windows the open work-panel header put the active resource close button beside the viewport-fixed toggle and the native window cluster, so at narrow widths two close icons read as one duplicated top-right action.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The header exposes one compact resource switcher, and closing a resource is owned by its existing unified context-menu row. The viewport-fixed toggle stays the sole panel-level collapse control, Windows/Linux window controls stay in their fixed right edge band, and subagent detail uses a back chevron. This is renderer presentation only: panel state ownership, resource lifecycle, window geometry, IPC, protocol, and storage are unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>The Windows top-right row has one window-close action and a separated toggle, so resource close can no longer be mistaken for closing the application, at the cost of one direct-click close affordance.</p><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep the header <code>X</code> and shrink native controls: platform hit targets must keep their size.</li><li>Add another close icon: D357 and ADR 0195 make the viewport-fixed toggle the only panel-level collapse control.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0220-windows-work-panel-toolbar.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0220WindowsWorkPanelToolbar = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0220WindowsWorkPanelToolbar as default
};

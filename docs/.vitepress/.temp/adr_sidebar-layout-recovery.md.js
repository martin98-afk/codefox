import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR sidebar-layout-recovery: Recover sidebar layout independently of Chromium storage","description":"","frontmatter":{},"headers":[],"relativePath":"adr/sidebar-layout-recovery.md","filePath":"adr/sidebar-layout-recovery.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/sidebar-layout-recovery.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-sidebar-layout-recovery-recover-sidebar-layout-independently-of-chromium-storage" tabindex="-1">ADR sidebar-layout-recovery: Recover sidebar layout independently of Chromium storage <a class="header-anchor" href="#adr-sidebar-layout-recovery-recover-sidebar-layout-independently-of-chromium-storage" aria-label="Permalink to &quot;ADR sidebar-layout-recovery: Recover sidebar layout independently of Chromium storage&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-11-07</li><li>Related: ADR 0016</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Sidebar presentation state lived only in renderer localStorage, so a fresh Chromium profile could hide every retained project except the host-selected one.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Main keeps an atomic, private <code>sidebar-preferences.json</code> copy in the selected app data root that only the trusted Main top frame reads or replaces over dedicated IPC, while Rust keeps owning projects, sessions, and the active workspace. Restore runs before bootstrap persists its selected project: an existing backup wins over the cache, a valid legacy cache is migrated otherwise, and only when both are absent or invalid may the renderer recover projects from the host. An unreadable backup is never overwritten by an empty startup snapshot.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A wiped profile no longer loses the sidebar; only an absent and invalid pair falls back to host recovery.</li><li>Writes stay atomic and bounded, with no schema or API change.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/sidebar-layout-recovery.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const sidebarLayoutRecovery = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  sidebarLayoutRecovery as default
};

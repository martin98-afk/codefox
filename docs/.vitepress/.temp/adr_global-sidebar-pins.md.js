import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Show pinned conversations in a global sidebar section","description":"","frontmatter":{},"headers":[],"relativePath":"adr/global-sidebar-pins.md","filePath":"adr/global-sidebar-pins.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/global-sidebar-pins.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-show-pinned-conversations-in-a-global-sidebar-section" tabindex="-1">ADR: Show pinned conversations in a global sidebar section <a class="header-anchor" href="#adr-show-pinned-conversations-in-a-global-sidebar-section" aria-label="Permalink to &quot;ADR: Show pinned conversations in a global sidebar section&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-13</li><li>Related: <a href="https://github.com/vastsa/PI-Desktop/issues/306" target="_blank" rel="noreferrer">#306</a> · E2E-SIDEBAR-global-pinned-conversations</li><li>Amends: <a href="./0016-sidebar-organization-and-multi-project-tabs">ADR 0016</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Conversation sorting puts pinned rows first, but project rendering then files them into chronological buckets, so an older pin can sit below today&#39;s unpinned conversations, and pins vanish when their project tab is collapsed or closed.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Render one global Pinned section above standalone Sessions and Projects, derived from existing session summaries and organization metadata rather than a second pin registry, including sessions whose project tab is not retained. Archive visibility applies to both the session and its owning project, while closed or collapsed projects do not hide otherwise visible pins. Each pin shows its project context and uses the existing session sort without date buckets, and pinned rows leave the ordinary rows before chronological grouping and the per-project row limit, though project membership stays intact for activity ordering and archive navigation. Rows reuse ordinary selection and actions, unpinning returns a session to its normal history location and restores focus to its relocated overflow control, and an empty section is omitted.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Pins stay discoverable across dates and projects without duplicate rows.</li><li>Existing persisted pins take effect with no storage migration, IPC change, or host ownership change.</li><li>Project context costs row width, so it is ellipsized under the title.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/global-sidebar-pins.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const globalSidebarPins = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  globalSidebarPins as default
};

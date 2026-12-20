import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Let a loaded plugin opt into the worker hierarchy","description":"","frontmatter":{},"headers":[],"relativePath":"adr/plugin-registered-worker-hierarchy.md","filePath":"adr/plugin-registered-worker-hierarchy.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/plugin-registered-worker-hierarchy.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-let-a-loaded-plugin-opt-into-the-worker-hierarchy" tabindex="-1">ADR: Let a loaded plugin opt into the worker hierarchy <a class="header-anchor" href="#adr-let-a-loaded-plugin-opt-into-the-worker-hierarchy" aria-label="Permalink to &quot;ADR: Let a loaded plugin opt into the worker hierarchy&quot;">​</a></h1><ul><li>Status: Accepted</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A collaboration worker is a durable session, not an in-process Task. Showing the ledger hierarchy unconditionally would change navigation for people who do not use session collaboration. Giving a plugin control of sidebar rows would let it redefine session identity, accessibility and navigation.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Use the data-free <code>contributes.sessionCollaborationSidebar: true</code> declaration. The host projects a registration only while the declaring plugin is loaded. It groups existing local sidebar rows in the plugin&#39;s activation scope using the bounded Host projection from <a href="./0240-independent-session-discovery-and-navigable-projections">ADR 0240</a>. Nothing is sent to the plugin, and it gains no session read or mutation capability.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Disabling a plugin changes presentation only: workers remain durable and navigable as ordinary rows. The read-only IPC does not change <code>SessionSummary</code> or the six reviewed plugin operations. Incomplete creation links leave sessions flat rather than attributing them to the wrong parent.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/plugin-registered-worker-hierarchy.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const pluginRegisteredWorkerHierarchy = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  pluginRegisteredWorkerHierarchy as default
};

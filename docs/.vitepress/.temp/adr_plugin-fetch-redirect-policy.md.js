import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Host-enforced plugin fetch redirect policy","description":"","frontmatter":{},"headers":[],"relativePath":"adr/plugin-fetch-redirect-policy.md","filePath":"adr/plugin-fetch-redirect-policy.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/plugin-fetch-redirect-policy.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-host-enforced-plugin-fetch-redirect-policy" tabindex="-1">ADR: Host-enforced plugin fetch redirect policy <a class="header-anchor" href="#adr-host-enforced-plugin-fetch-redirect-policy" aria-label="Permalink to &quot;ADR: Host-enforced plugin fetch redirect policy&quot;">​</a></h1><ul><li>Status: Accepted (implementation candidate for #1475)</li><li>Date: 2026-10-08</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A plugin connecting to a user-selected endpoint must refuse or inspect a redirect before the host contacts its destination, which an optional request field cannot do on old hosts that ignore unknown options, and the injected fetch service returns a fully materialized response, too late for the host to decide.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Add follow/error/manual to the existing SDK request plus a read-only <code>net.getCapabilities</code> query, keeping an omitted mode equivalent to legacy follow. The hop loop moves into a focused host module whose injection seam is a single-hop transport receiving manual redirect mode and the shared abort signal, so the plugin-child RPC and the panel bridge share one policy.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Post-response inspection cannot prevent a followed request and is rejected.</li><li>Capability detection lets a plugin refuse an unsupported host before sending anything, which a version check cannot do for development hosts.</li><li>Grants, request rewriting, storage, and sandbox boundaries are unchanged, while transports must honor manual redirect and abort semantics.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/plugin-fetch-redirect-policy.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const pluginFetchRedirectPolicy = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  pluginFetchRedirectPolicy as default
};

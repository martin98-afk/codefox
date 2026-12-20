import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0004: No remote Gateway in the MVP","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0004-no-gateway-in-mvp.md","filePath":"adr/0004-no-gateway-in-mvp.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0004-no-gateway-in-mvp.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0004-no-remote-gateway-in-the-mvp" tabindex="-1">ADR 0004: No remote Gateway in the MVP <a class="header-anchor" href="#adr-0004-no-remote-gateway-in-the-mvp" aria-label="Permalink to &quot;ADR 0004: No remote Gateway in the MVP&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Products such as LiveAgent ship a remote WebUI/Gateway, so the first release had to decide whether remote control of the local agent belongs in scope.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The MVP builds no remote Gateway and no browser-based remote control. The local-first desktop loop and its permission model are proven first; a remote link would add authentication, synchronization, and security work ahead of that.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Scope converges and the security model stays simple.</li><li>No browser-based remote control of the local agent in the short term.</li><li>Remote capability needs its own ADR and milestone.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0004-no-gateway-in-mvp.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0004NoGatewayInMvp = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0004NoGatewayInMvp as default
};

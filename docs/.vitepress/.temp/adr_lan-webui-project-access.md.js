import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Device confirmation grants access to all local LAN WebUI projects","description":"","frontmatter":{},"headers":[],"relativePath":"adr/lan-webui-project-access.md","filePath":"adr/lan-webui-project-access.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/lan-webui-project-access.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-device-confirmation-grants-access-to-all-local-lan-webui-projects" tabindex="-1">ADR: Device confirmation grants access to all local LAN WebUI projects <a class="header-anchor" href="#adr-device-confirmation-grants-access-to-all-local-lan-webui-projects" aria-label="Permalink to &quot;ADR: Device confirmation grants access to all local LAN WebUI projects&quot;">​</a></h1><ul><li>Status: Superseded by <a href="./lan-webui-code-pairing">One-time code pairing</a></li><li>Date: 2026-11-26</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Individual project allowlists made pairing depend on a second selection.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The original decision shared all local projects after a separate confirmation. It is superseded by <a href="./lan-webui-code-pairing">One-time code pairing</a>.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>See the <a href="./../spec/01-product/03-lan-webui-mvp">LAN WebUI MVP</a> for current behavior.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/lan-webui-project-access.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const lanWebuiProjectAccess = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  lanWebuiProjectAccess as default
};

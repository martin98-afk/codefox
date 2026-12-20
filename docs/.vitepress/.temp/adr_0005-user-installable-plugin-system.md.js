import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0005: User-installable plugin system","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0005-user-installable-plugin-system.md","filePath":"adr/0005-user-installable-plugin-system.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0005-user-installable-plugin-system.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0005-user-installable-plugin-system" tabindex="-1">ADR 0005: User-installable plugin system <a class="header-anchor" href="#adr-0005-user-installable-plugin-system" aria-label="Permalink to &quot;ADR 0005: User-installable plugin system&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-25</li><li>Updated: 2026-07-25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Built-in features are not enough: users must install plugins that extend commands, panels, agent tools, and skills without the app loading arbitrary Electron main scripts.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Adopt a first-party plugin system of directory packages whose <code>manifest.json</code> declares contributions and permissions, with local install, enable, disable, and uninstall and default-deny permissions with explicit grants.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users extend the product without forking it, across UI and agent surfaces.</li><li>The host owns validation, auditing, and a management UI.</li><li>The marketplace stays out of scope for now.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0005-user-installable-plugin-system.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0005UserInstallablePluginSystem = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0005UserInstallablePluginSystem as default
};

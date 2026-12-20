import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0261: Plugin Appearance Extensions","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0261-plugin-appearance-extensions.md","filePath":"adr/0261-plugin-appearance-extensions.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0261-plugin-appearance-extensions.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0261-plugin-appearance-extensions" tabindex="-1">ADR 0261: Plugin Appearance Extensions <a class="header-anchor" href="#adr-0261-plugin-appearance-extensions" aria-label="Permalink to &quot;ADR 0261: Plugin Appearance Extensions&quot;">​</a></h1><h2 id="status" tabindex="-1">Status <a class="header-anchor" href="#status" aria-label="Permalink to &quot;Status&quot;">​</a></h2><p>Accepted for implementation.</p><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Plugins can contribute static sanitized themes but cannot safely vary a declared theme at runtime or offer their own configuration surface, and letting plugin code inject CSS, renderer DOM, or arbitrary Settings routes would break host ownership of navigation and native window chrome.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>ui.settings</code> is an independent permission: a loaded plugin holding it and <code>ui.theme</code> may contribute one validated, data-only scenic destination, which the host renders in the <strong>Extensions</strong> group after the core Settings groups while keeping ordering, the search shell, titlebar, and fallback navigation. Every scenic node is rendered by the host in its normal React tree, so plugins contribute no entry document, DOM, styles, scripts, or actions. <code>pi.themes.setVariables(themeId, values)</code> requires <code>ui.theme</code> and accepts values only for the caller&#39;s declared variables, typed as <code>length</code>, finite <code>number</code>, strict hex <code>color</code>, or fixed <code>select</code>, rejecting host-reserved names, undeclared keys, unsafe CSS fragments, and cross-plugin ids. Accepted values persist in plugin-private settings, and disable, uninstall, crash, or reload removes every owned destination.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Theme packs can offer bounded controls such as a backdrop blur number without re-injecting stylesheet text.</li><li>Settings extensions keep the existing plugin sandbox and lifecycle boundaries.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0261-plugin-appearance-extensions.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0261PluginAppearanceExtensions = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0261PluginAppearanceExtensions as default
};

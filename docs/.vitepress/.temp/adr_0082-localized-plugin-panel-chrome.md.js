import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0082: Localized and page-adaptive plugin panel chrome","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0082-localized-plugin-panel-chrome.md","filePath":"adr/0082-localized-plugin-panel-chrome.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0082-localized-plugin-panel-chrome.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0082-localized-and-page-adaptive-plugin-panel-chrome" tabindex="-1">ADR 0082: Localized and page-adaptive plugin panel chrome <a class="header-anchor" href="#adr-0082-localized-and-page-adaptive-plugin-panel-chrome" aria-label="Permalink to &quot;ADR 0082: Localized and page-adaptive plugin panel chrome&quot;">​</a></h1><ul><li>Status: Accepted</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A plugin panel&#39;s titlebar took a single manifest string and the preload chrome defaulted to a dark surface, splitting the panel from the active UI language and giving light plugin pages a black header.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>ui.title</code> accepts the existing string form or a localized object holding both <code>en</code> and <code>zh-CN</code>, resolved against the active UI locale and falling back to the other label, then the manifest name. The host passes the active light/dark theme, and the preload samples the document&#39;s computed body background and foreground for the titlebar, using the host theme when the page is transparent. The titlebar stays in the closed preload-owned Shadow DOM, so plugin CSS cannot restyle host controls.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Authors ship one manifest with English and Simplified Chinese titles, and chrome stays coherent with custom pages and the host theme.</li><li>A panel that recolors after first paint is not re-inspected; string manifests and panel dimensions stay compatible.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0082-localized-plugin-panel-chrome.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0082LocalizedPluginPanelChrome = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0082LocalizedPluginPanelChrome as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0182: Traditional Chinese shell locale","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0182-traditional-chinese-shell-locale.md","filePath":"adr/0182-traditional-chinese-shell-locale.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0182-traditional-chinese-shell-locale.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0182-traditional-chinese-shell-locale" tabindex="-1">ADR 0182: Traditional Chinese shell locale <a class="header-anchor" href="#adr-0182-traditional-chinese-shell-locale" aria-label="Permalink to &quot;ADR 0182: Traditional Chinese shell locale&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-08</li><li>Related: ADR 0160, D314, E2E-091</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The locale registry made the language picker extensible, but every Traditional Chinese OS tag still resolved to the Simplified catalog, so Auto selection was wrong for those users.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Ship <code>zh-TW</code> as an independent full shell catalog named <code>繁體中文</code>, resolving <code>zh-TW</code>, <code>zh-Hant</code>, <code>zh-HK</code>, and <code>zh-MO</code> (including underscore forms) to it while generic <code>zh</code> and Simplified regions stay on <code>zh-CN</code>. Add <code>zh-TW</code> to <code>AppSettings.language</code>, package the <code>zh-TW</code> and <code>zh_TW</code> Electron locale directories, and add a matching changelog catalog, with no host protocol or storage schema change; plugin manifests keep their <code>en</code> + <code>zh-CN</code> contract per ADR 0160.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Traditional Chinese users get an independent shell, correct Auto detection, and Traditional Chinese release notes.</li><li>Catalog parity tests cover one additional shipped locale, and new locales still follow ADR 0160&#39;s registry steps.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Map Traditional Chinese tags to <code>zh-CN</code>: rejected, the script and terminology differ.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0182-traditional-chinese-shell-locale.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0182TraditionalChineseShellLocale = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0182TraditionalChineseShellLocale as default
};

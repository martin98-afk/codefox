import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0185: Korean shell locale","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0185-korean-shell-locale.md","filePath":"adr/0185-korean-shell-locale.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0185-korean-shell-locale.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0185-korean-shell-locale" tabindex="-1">ADR 0185: Korean shell locale <a class="header-anchor" href="#adr-0185-korean-shell-locale" aria-label="Permalink to &quot;ADR 0185: Korean shell locale&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-09</li><li>Related: ADR 0160, ADR 0182, ADR 0183, D349</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The searchable locale registry already supported complete shell catalogs, but Korean users were limited to English or another shipped locale. Korean is a distinct language and must not be served by a fallback catalog.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Ship a complete Korean shell catalog in the shared i18n package, named <code>한국어</code> / <code>Korean</code>, and resolve <code>ko</code> and regional <code>ko-*</code> OS tags to it, including <code>AppSettings.language</code> and the Electron Chromium locale allowlist. A Korean product changelog catalog mirrors English versions and highlight counts. The existing English-first contract holds: identical keys, interpolation variables, searchable picker behavior, English fallback for plugin labels, and no host protocol, storage schema, or IPC version change.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Korean is selectable and auto-detected without reloading the renderer.</li><li>Catalog and changelog parity tests cover Korean like other shipped locales.</li><li>Regional variants share one base catalog; spelling variants can be added later without changing the picker contract.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Register <code>ko</code> with an English fallback: rejected because the picker would advertise an untranslated shell.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0185-korean-shell-locale.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0185KoreanShellLocale = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0185KoreanShellLocale as default
};

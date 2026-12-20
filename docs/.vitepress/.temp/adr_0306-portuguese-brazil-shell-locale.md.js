import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0306: Brazilian Portuguese (pt-BR) shell locale","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0306-portuguese-brazil-shell-locale.md","filePath":"adr/0306-portuguese-brazil-shell-locale.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0306-portuguese-brazil-shell-locale.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0306-brazilian-portuguese-pt-br-shell-locale" tabindex="-1">ADR 0306: Brazilian Portuguese (pt-BR) shell locale <a class="header-anchor" href="#adr-0306-brazilian-portuguese-pt-br-shell-locale" aria-label="Permalink to &quot;ADR 0306: Brazilian Portuguese (pt-BR) shell locale&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-23</li><li>Related: ADR 0160, ADR 0182, ADR 0183, ADR 0185, D314, D605</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The locale registry supports complete shell catalogs, but Brazilian Portuguese users were limited to English or another shipped locale, although Portuguese orthography, grammar, and technical terminology are served by neither an English fallback nor European Portuguese.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Ship a complete Brazilian Portuguese shell catalog at <code>packages/i18n/src/locales/pt-BR</code>, named <code>Português (Brasil)</code> / <code>Portuguese (Brazil)</code>. Resolve <code>pt-BR</code>, <code>pt_BR</code>, and generic <code>pt</code> / regional <code>pt-*</code> OS tags to it, add <code>pt-BR</code> to persisted <code>AppSettings.language</code> and <code>pt-BR</code> / <code>pt_BR</code> to the Electron Chromium locale allowlist, and ship a Brazilian Portuguese changelog catalog with the same version and highlight-count set as English. Catalog keys, interpolation variables, picker behavior, and the English fallback for plugin labels stay unchanged, and no host protocol, storage schema, or IPC version changes.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users select <code>Português (Brasil)</code> or rely on Auto detection without a renderer reload.</li><li>Parity tests cover <code>pt-BR</code> alongside the existing locales.</li><li>Regional variants resolve here; <code>pt-PT</code> can later ship independently.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Register <code>pt-BR</code> with an English fallback: rejected, the picker would advertise an untranslated shell.</li><li>Add generic <code>pt</code> only: rejected, <code>pt-BR</code> is the convention users expect.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0306-portuguese-brazil-shell-locale.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0306PortugueseBrazilShellLocale = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0306PortugueseBrazilShellLocale as default
};

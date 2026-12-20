import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0009: English-first globalization","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0009-english-first-globalization.md","filePath":"adr/0009-english-first-globalization.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0009-english-first-globalization.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0009-english-first-globalization" tabindex="-1">ADR 0009: English-first globalization <a class="header-anchor" href="#adr-0009-english-first-globalization" aria-label="Permalink to &quot;ADR 0009: English-first globalization&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>PI-Desktop targets global users and open contribution; Chinese-only product surfaces would block international adoption and plugin growth.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The project is English-first. UI source strings, specs, ADRs, comments, commits, issues, and plugin docs are authored in English, and core code carries no hard-coded non-English copy. The i18n framework is required from early UI work; other locales, Chinese included, ship as optional locale packs keyed by stable message IDs and are never the source of truth.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>External contribution and the plugin ecosystem share one language default.</li><li>Chinese copy becomes a translation layer, not the authoring format.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0009-english-first-globalization.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0009EnglishFirstGlobalization = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0009EnglishFirstGlobalization as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0013: Consolidate settings navigation into four destinations","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0013-compact-settings-directory.md","filePath":"adr/0013-compact-settings-directory.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0013-compact-settings-directory.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0013-consolidate-settings-navigation-into-four-destinations" tabindex="-1">ADR 0013: Consolidate settings navigation into four destinations <a class="header-anchor" href="#adr-0013-consolidate-settings-navigation-into-four-destinations" aria-label="Permalink to &quot;ADR 0013: Consolidate settings navigation into four destinations&quot;">​</a></h1><ul><li>Status: Superseded in part by ADR 0026</li><li>Date: 2026-07-26</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Baseline 0.4.0 froze a broad Codex-aligned settings rail in D062–D065, with grouped destinations and many placeholder rows. The shipped local-first workflows need fewer top-level choices, and changing frozen visual-parity decisions requires an explicit baseline decision rather than a silent rewrite.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Keep the full-page settings shell, Back to app action, search control, rail metrics, content cards, and theme behavior from D063/D070, and replace the grouped directory with exactly four destinations in this order: General, Configuration, Import sessions, About. Appearance becomes a card inside General and Providers a card inside Configuration, neither as a standalone destination, and no placeholder destinations render. Provider deep links target the Providers card; plugin management stays on the app shell&#39;s Plugins destination.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The rail only holds implemented destinations, with theme and provider management still reachable as cards.</li><li>The shell and its visual metrics are unchanged.</li><li>Specs and E2E assert the four-item order; D090 supersedes the navigation portions of D062–D065 and the Account-specific metric in D070.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep the broad Codex directory: rejected, empty destinations obscure the implemented workflows.</li><li>Drop Appearance or Providers entirely: rejected, both are required product capabilities.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0013-compact-settings-directory.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0013CompactSettingsDirectory = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0013CompactSettingsDirectory as default
};

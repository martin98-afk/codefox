import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0058: Extensions Page Density and Theme-Readable Button Surfaces","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0058-extensions-page-density-and-button-contrast.md","filePath":"adr/0058-extensions-page-density-and-button-contrast.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0058-extensions-page-density-and-button-contrast.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0058-extensions-page-density-and-theme-readable-button-surfaces" tabindex="-1">ADR 0058: Extensions Page Density and Theme-Readable Button Surfaces <a class="header-anchor" href="#adr-0058-extensions-page-density-and-theme-readable-button-surfaces" aria-label="Permalink to &quot;ADR 0058: Extensions Page Density and Theme-Readable Button Surfaces&quot;">​</a></h1><ul><li>Status: Accepted (IA amended by ADR 0112)</li><li>Date: 2026-08-05</li><li>Related: D196, ADR 0112</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The Extensions destination is a two-tab plugin surface (Installed, Marketplace) whose four-counter overview band repeated state the tabs, groups, and update alerts already showed, and the shared button primitive leaned on gray-scale aliases and transparent fills that left secondary actions weak in dark mode.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Remove the overview band and its four derived counters, keeping the two tabs with counts, installed state groups, and pending-update alerts as the hierarchy. Define primary and secondary buttons on semantic tokens — <code>--ds-accent</code> over <code>--ds-bg-primary</code>, <code>--ds-bg-secondary</code> with <code>--ds-text-primary</code> and <code>--ds-border-default</code>, hover on <code>--ds-accent-hover</code> and <code>--ds-bg-tertiary</code>. This is a renderer presentation change only: no plugin, MCP, skill, marketplace, permission, host, protocol, or storage contract changes.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The header and segmented control reach content sooner, with counts next to the surface they describe.</li><li>Actions gain an opaque theme-correct surface and a visible semantic edge in both themes.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep the band narrowed to two cards: still duplicates state.</li><li>Hard-code per-theme colors: bypasses the semantic token contract.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0058-extensions-page-density-and-button-contrast.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0058ExtensionsPageDensityAndButtonContrast = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0058ExtensionsPageDensityAndButtonContrast as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0110: Version the plugin panel chrome spacing contract","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0110-plugin-panel-chrome-spacing-contract.md","filePath":"adr/0110-plugin-panel-chrome-spacing-contract.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0110-plugin-panel-chrome-spacing-contract.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0110-version-the-plugin-panel-chrome-spacing-contract" tabindex="-1">ADR 0110: Version the plugin panel chrome spacing contract <a class="header-anchor" href="#adr-0110-version-the-plugin-panel-chrome-spacing-contract" aria-label="Permalink to &quot;ADR 0110: Version the plugin panel chrome spacing contract&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-20</li><li>Related: <a href="./0092-plugin-owned-panel-surface">ADR 0092</a> · <a href="./0093-plugin-panel-strict-drag-band">ADR 0093</a> · <a href="./0104-plugin-contributed-work-panel-views">ADR 0104</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The host-owned plugin capsule reserves a strict drag band, and older plugin pages relied on preload-added padding while newer pages also read the host titlebar variable. Host padding then duplicated the safe area and left blank space above the plugin toolbar.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>A current plugin page declares <code>&lt;meta name=&quot;pi-plugin-chrome&quot; content=&quot;v2&quot;&gt;</code>. The preload publishes <code>--pi-plugin-titlebar-height</code> before layout with the detached band height or <code>0px</code> when docked, and v2 pages own their flow spacing through that variable while the host adds no extra top padding; pages without the marker keep the legacy additive offset. The host capsule stays a closed, page-adaptive three-control capsule in the band, and first-party pages and generated templates use the v2 marker with the neutral token ramp.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Detached and docked pages share one deterministic spacing contract.</li><li>Existing third-party pages render unchanged until authors adopt the marker.</li><li>The marker is a small HTML contract, not a manifest schema change.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0110-plugin-panel-chrome-spacing-contract.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0110PluginPanelChromeSpacingContract = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0110PluginPanelChromeSpacingContract as default
};

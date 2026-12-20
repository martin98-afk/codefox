import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0007: Plugin distribution package format uses .piplug (zip)","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0007-plugin-package-format.md","filePath":"adr/0007-plugin-package-format.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0007-plugin-package-format.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0007-plugin-distribution-package-format-uses-piplug-zip" tabindex="-1">ADR 0007: Plugin distribution package format uses .piplug (zip) <a class="header-anchor" href="#adr-0007-plugin-distribution-package-format-uses-piplug-zip" aria-label="Permalink to &quot;ADR 0007: Plugin distribution package format uses .piplug (zip)&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Plugins need one distributable package format that is easy to share locally, download from a marketplace, and verify before installation.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>.piplug</code> is the product-level distribution extension; the payload is a zip archive with <code>manifest.json</code> at the root. The same verification logic covers packages and loose local directories. Path-safety checks run before installation, and marketplace packages carry at least a sha256 checksum.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A lightweight toolchain that developers can unzip and inspect.</li><li>Installation must reject zip-slip paths and oversized archives.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>An opaque single-file bundle: rejected because it is harder to inspect and verify before install.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0007-plugin-package-format.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0007PluginPackageFormat = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0007PluginPackageFormat as default
};

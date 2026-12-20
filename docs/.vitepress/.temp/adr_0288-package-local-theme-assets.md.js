import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0288: Package-local theme assets remain available","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0288-package-local-theme-assets.md","filePath":"adr/0288-package-local-theme-assets.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0288-package-local-theme-assets.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0288-package-local-theme-assets-remain-available" tabindex="-1">ADR 0288: Package-local theme assets remain available <a class="header-anchor" href="#adr-0288-package-local-theme-assets-remain-available" aria-label="Permalink to &quot;ADR 0288: Package-local theme assets remain available&quot;">​</a></h1><ul><li>Status: Accepted for implementation</li><li>Date: 2026-09-17</li><li>Decision: D445</li><li>Amends: ADR 0255</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0255 allowed external absolute paths for theme contributions, which cannot identify an image inside an installed marketplace archive on another machine, while host-rendered scenic Settings destinations need images that travel with the theme package.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li>A declared theme asset may be an extension-whitelisted absolute path, keeping ADR 0255&#39;s validation and percent-encoded URL keys, or a package-relative path.</li><li>The host resolves a package-relative path with <code>resolveInsidePlugin</code>, rejects traversal and <code>node_modules</code>, checks existence and the shared asset budget, then records the file under its package-relative key.</li><li><code>plugin-asset:</code> remains the sole renderer access path: it serves only registry files with the extension MIME allowlist, no-store and nosniff, and is revoked on disable, unload, or crash.</li><li>Scenic card previews must name a declared asset of the same plugin and add no filesystem, network, or renderer-DOM authority.</li></ol><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Marketplace theme packs ship portable local art without arbitrary filesystem reads, themes naming an absolute path keep working, and an undeclared CSS <code>url()</code> is rejected before it reaches the renderer.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0288-package-local-theme-assets.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0288PackageLocalThemeAssets = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0288PackageLocalThemeAssets as default
};

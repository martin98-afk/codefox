import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0105: Ship Files as a bundled plugin; keep Review in the host","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0105-files-as-a-bundled-plugin.md","filePath":"adr/0105-files-as-a-bundled-plugin.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0105-files-as-a-bundled-plugin.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0105-ship-files-as-a-bundled-plugin-keep-review-in-the-host" tabindex="-1">ADR 0105: Ship Files as a bundled plugin; keep Review in the host <a class="header-anchor" href="#adr-0105-ship-files-as-a-bundled-plugin-keep-review-in-the-host" aria-label="Permalink to &quot;ADR 0105: Ship Files as a bundled plugin; keep Review in the host&quot;">​</a></h1><ul><li>Status: Superseded by <a href="./0241-vendored-updatable-file-view-plugin">ADR 0241</a></li><li>Date: 2026-08-19</li><li>Related: <a href="./0019-work-panel-subsystems">ADR 0019</a> · <a href="./0104-plugin-contributed-work-panel-views">ADR 0104</a> · <a href="./0108-remove-built-in-interactive-terminal">ADR 0108</a> · <a href="./0170-work-panel-browser-as-bundled-plugin">ADR 0170</a> · D451</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The work panel exposes a public extension point for contributed views, so the bundled Files browser had to exercise that public path instead of staying a host-only view. Review stays transcript-owned by ADR 0043 and therefore has a different boundary.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>pi.files</code> becomes a bundled first-party plugin contributing its view through <code>contributes.views</code>, enabled by default, uninstallable, disableable by the user, and reading the filesystem only through public permission-gated APIs. Only the Files tool migrates; transcript-owned <code>file:&lt;path&gt;</code> resources stay, and Review opens only on explicit user action (D451). Browser chrome ships as bundled plugin <code>pi.browser</code> over the same public API.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Superseded by ADR 0241, which replaced the bundled plugin with the vendored, updatable file view plugin <code>pi.file-manager</code>; the reasoning above is what the replacement inherits. The terminal clause was already superseded by ADR 0108.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0105-files-as-a-bundled-plugin.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0105FilesAsABundledPlugin = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0105FilesAsABundledPlugin as default
};

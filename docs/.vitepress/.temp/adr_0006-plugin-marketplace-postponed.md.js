import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0006: Postpone the plugin marketplace; build the local plugin runtime first","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0006-plugin-marketplace-postponed.md","filePath":"adr/0006-plugin-marketplace-postponed.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0006-plugin-marketplace-postponed.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0006-postpone-the-plugin-marketplace-build-the-local-plugin-runtime-first" tabindex="-1">ADR 0006: Postpone the plugin marketplace; build the local plugin runtime first <a class="header-anchor" href="#adr-0006-postpone-the-plugin-marketplace-build-the-local-plugin-runtime-first" aria-label="Permalink to &quot;ADR 0006: Postpone the plugin marketplace; build the local plugin runtime first&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Plugin extensibility is required, but a marketplace without a stable runtime would only distribute packages that cannot run safely, and local plugins already satisfy the core customization demand.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Complete the local plugin system first: loading, permissions, commands, tools, and lifecycle. Keep the marketplace deferred with its protocol and data model frozen, and let its first version only browse, download, verify, and manually update packages, since trust, signing, and the remote supply chain are harder than local execution.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users get a stable core path instead of a store experience in the short term.</li><li>The plugin contract stays free to change while the marketplace contract is frozen text only.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0006-plugin-marketplace-postponed.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0006PluginMarketplacePostponed = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0006PluginMarketplacePostponed as default
};

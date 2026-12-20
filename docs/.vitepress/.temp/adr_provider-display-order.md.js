import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Persist provider display order independently of configuration","description":"","frontmatter":{},"headers":[],"relativePath":"adr/provider-display-order.md","filePath":"adr/provider-display-order.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/provider-display-order.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-persist-provider-display-order-independently-of-configuration" tabindex="-1">ADR: Persist provider display order independently of configuration <a class="header-anchor" href="#adr-persist-provider-display-order-independently-of-configuration" aria-label="Permalink to &quot;ADR: Persist provider display order independently of configuration&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Related: Issue #587, ADR 0114, ADR 0259</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Provider rows list in creation order, but users need frequently used services ahead of others in settings and model menus, and list placement must survive the manifest reconciliation that owns provider configuration.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Host-core stores ordered IDs under the existing <code>kv</code> key <code>providers.order</code> and applies them to <code>providers.list</code>, and the additive <code>providers.reorder</code> RPC moves one ID before or after another under the host state lock, so the renderer sends a move rather than a replacement list and a provider created during a drag stays present. Cards use pointer dragging with a live slot preview, keyboard moves share the list-order transformation with model ordering, and a failed save restores the accepted order.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>No SQL schema or protocol-version migration is needed, and older clients ignore the metadata.</li><li>New providers append in creation order and stale saved IDs are ignored, so sorting a plugin row grants no permission to edit its fields.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Renderer-only storage: rejected; order would depend on which consumer lists providers.</li><li>A sort field in provider configuration: rejected; it would mix user placement with plugin-managed fields.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/provider-display-order.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const providerDisplayOrder = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  providerDisplayOrder as default
};

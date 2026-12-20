import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Bounded binary response mode for plugin net.fetch","description":"","frontmatter":{},"headers":[],"relativePath":"adr/plugin-net-fetch-binary-response.md","filePath":"adr/plugin-net-fetch-binary-response.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/plugin-net-fetch-binary-response.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-bounded-binary-response-mode-for-plugin-net-fetch" tabindex="-1">ADR: Bounded binary response mode for plugin net.fetch <a class="header-anchor" href="#adr-bounded-binary-response-mode-for-plugin-net-fetch" aria-label="Permalink to &quot;ADR: Bounded binary response mode for plugin net.fetch&quot;">​</a></h1><ul><li>Status: accepted</li><li>Date: 2026-11-20</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Plugins that integrate media services sometimes receive result bytes through an HTTP endpoint. The existing <code>pi.net.fetch</code> contract returns <code>bodyText</code>, which is suitable for JSON and text APIs but corrupts arbitrary media bytes. Reading remote files through a plugin&#39;s local filesystem or direct Node networking would bypass the host&#39;s permission and egress controls.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Add an optional <code>responseType: &quot;base64&quot;</code> mode to the host-mediated <code>pi.net.fetch</code> API. The host reads the response stream with a bounded byte limit, returns canonical Base64 together with the response content type and byte length, and rejects oversized responses before returning partial data. The default text mode remains unchanged.</p><p>The host advertises <code>binaryResponseBody</code> and <code>maxResponseBodyBytes</code> through <code>pi.net.getCapabilities</code>. Plugins must check these capabilities before requesting binary responses. Existing URL validation, egress allowlists, permission checks, redirect handling, timeout ownership and audit behavior apply to both response modes.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Media plugins can download bounded result bytes through the same audited host boundary used for JSON requests. The host owns allocation and size enforcement. Older hosts remain compatible with existing text requests and must be treated as unable to download binary results when the capability is absent. Plugins still own media-type validation, hash verification, persistence and retry semantics.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/plugin-net-fetch-binary-response.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const pluginNetFetchBinaryResponse = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  pluginNetFetchBinaryResponse as default
};

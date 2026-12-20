import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0301: Explicit append-only WebDAV compatibility mode","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0301-explicit-append-only-webdav-compatibility-mode.md","filePath":"adr/0301-explicit-append-only-webdav-compatibility-mode.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0301-explicit-append-only-webdav-compatibility-mode.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0301-explicit-append-only-webdav-compatibility-mode" tabindex="-1">ADR 0301: Explicit append-only WebDAV compatibility mode <a class="header-anchor" href="#adr-0301-explicit-append-only-webdav-compatibility-mode" aria-label="Permalink to &quot;ADR 0301: Explicit append-only WebDAV compatibility mode&quot;">​</a></h1><ul><li>Status: Superseded by <a href="./s3-only-configuration-backup-sync">S3-only configuration backup and sync</a></li><li>Date: 2026-09-22</li><li>Amends: ADR 0300</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Some WebDAV servers accept <code>If-None-Match</code> and <code>If-Match</code> but ignore the preconditions, so treating an unconditional <code>PUT</code> as a compare-and-swap would let two devices overwrite a shared head without detecting the race. A server&#39;s WebDAV support does not by itself prove conditional-write semantics.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Strict conditional writes stayed the default, and an explicitly selected append-only compatibility mode existed for servers that failed the conditional-write probe but could list a collection with <code>PROPFIND</code>. Each device received a random stable identifier and published only its own encrypted pointer under <code>vault/&lt;vault-id&gt;/heads/&lt;device-id&gt;</code>; a sync listed every device pointer, walked their bounded parent graph, dropped ancestor pointers, and merged the remaining tips against the last acknowledged base. Revisions and resources used unique immutable identifiers, the mode retained remote history without cleanup, and all devices sharing a vault had to select the same mode.</p><p>This design is retired. S3-only configuration backup and sync requires reliable conditional writes and keeps no append-only fallback; existing WebDAV data is preserved without migration.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0301-explicit-append-only-webdav-compatibility-mode.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0301ExplicitAppendOnlyWebdavCompatibilityMode = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0301ExplicitAppendOnlyWebdavCompatibilityMode as default
};

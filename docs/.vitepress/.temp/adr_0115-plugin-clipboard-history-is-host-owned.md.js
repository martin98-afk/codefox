import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0115: Keep plugin clipboard history host-owned and in memory","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0115-plugin-clipboard-history-is-host-owned.md","filePath":"adr/0115-plugin-clipboard-history-is-host-owned.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0115-plugin-clipboard-history-is-host-owned.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0115-keep-plugin-clipboard-history-host-owned-and-in-memory" tabindex="-1">ADR 0115: Keep plugin clipboard history host-owned and in memory <a class="header-anchor" href="#adr-0115-keep-plugin-clipboard-history-host-owned-and-in-memory" aria-label="Permalink to &quot;ADR 0115: Keep plugin clipboard history host-owned and in memory&quot;">​</a></h1><ul><li>Status: Accepted (amended 2026-08-21)</li><li>Date: 2026-08-21</li><li>Related: Issue #9, ADR 0008, ADR 0059</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Clipboard-history plugins had no Electron clipboard access, so they polled <code>readText()</code> and kept a second store while the host polled the native clipboard for images. That repeated work read and encoded unchanged screenshots, burned idle resources, and still missed copies between samples. History is also more sensitive than the current clipboard, so per-plugin recorders would duplicate data and weaken the permission boundary.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The Electron main process keeps one rolling in-memory history and exposes it to plugins as <code>pi.clipboard.getHistory()</code>, reusing the <code>clipboard.read</code> permission and returning newest-first text and image entries. The host never polls the system clipboard: it records text written through <code>writeText</code> and content from the Composer&#39;s user-initiated <code>paste</code> event, whose bytes the renderer already holds, normalizing images to PNG during that request only. Consecutive identical content collapses with a refreshed timestamp, retention, entry count, and total payload are bounded, and the history is cleared on application exit.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Idle applications stop reading and encoding clipboard content, and a paste costs no second native read.</li><li><code>getHistory()</code> holds host writes and Composer pastes only; content copied before startup or never pasted is not recoverable.</li><li>History stays host-owned, in memory, and behind the existing permission.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0115-plugin-clipboard-history-is-host-owned.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0115PluginClipboardHistoryIsHostOwned = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0115PluginClipboardHistoryIsHostOwned as default
};

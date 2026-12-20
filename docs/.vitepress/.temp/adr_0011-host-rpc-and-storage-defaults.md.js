import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0011: Freeze host RPC, storage ownership, and mode defaults","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0011-host-rpc-and-storage-defaults.md","filePath":"adr/0011-host-rpc-and-storage-defaults.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0011-host-rpc-and-storage-defaults.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0011-freeze-host-rpc-storage-ownership-and-mode-defaults" tabindex="-1">ADR 0011: Freeze host RPC, storage ownership, and mode defaults <a class="header-anchor" href="#adr-0011-freeze-host-rpc-storage-ownership-and-mode-defaults" aria-label="Permalink to &quot;ADR 0011: Freeze host RPC, storage ownership, and mode defaults&quot;">​</a></h1><ul><li>Status: Accepted; mode-profile clause superseded in part by ADR 0053; permission-timeout clause amended by ADR 0310</li><li>Date: 2026-07-25</li><li>Related: <code>docs/spec/03-runtime/06-host-rpc-protocol.md</code></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Several high-impact defaults — the Electron↔Rust transport, SQLite ownership, the default interaction mode, and how permission approvals end — were still open after baseline 0.3.0, and each one fixes process and data ownership.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Freeze: Rust sidecar over stdio JSON-RPC (NDJSON); SQLite owned by host-core alone; Agent as the default mode; permission approvals without an automatic deadline; session grants keyed by toolName; macOS arm64 first; typebox schemas; i18next. The former restricted (read-only) profile clause is superseded by ADR 0053, which replaces the operating-state decision of ADR 0052 with the current Plan workflow.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Process and data ownership stays unambiguous.</li><li>Exclusive Rust database ownership requires host RPC coverage early.</li><li>The text JSON-RPC protocol may later need a binary upgrade.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0011-host-rpc-and-storage-defaults.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0011HostRpcAndStorageDefaults = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0011HostRpcAndStorageDefaults as default
};

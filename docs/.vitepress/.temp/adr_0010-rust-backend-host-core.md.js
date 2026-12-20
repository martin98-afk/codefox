import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0010: Use Rust as backend host core","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0010-rust-backend-host-core.md","filePath":"adr/0010-rust-backend-host-core.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0010-rust-backend-host-core.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0010-use-rust-as-backend-host-core" tabindex="-1">ADR 0010: Use Rust as backend host core <a class="header-anchor" href="#adr-0010-use-rust-as-backend-host-core" aria-label="Permalink to &quot;ADR 0010: Use Rust as backend host core&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>PI-Desktop needs a local backend for filesystem tools, command execution, plugin isolation, secure storage, and long-running host services. A TypeScript backend inside Electron main is workable but weak for systems work and isolation.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Use <strong>Rust as the backend host core</strong>. Rendering stays in React, windows and lifecycle stay in Electron main, providers and the agent loop stay with pi in Node, and Rust owns tools, the permission gateway, plugin host services, persistence adapters, and privileged operations. The renderer reaches Rust through IPC plus a local RPC or FFI; the MVP uses a Rust sidecar over local RPC for the clearest isolation. Rewriting pi or the UI in Rust is out of scope.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Tools and plugins get a real security boundary instead of Electron main.</li><li>A second binary must be built and shipped.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0010-rust-backend-host-core.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0010RustBackendHostCore = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0010RustBackendHostCore as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0003: Hybrid runtime — Rust host core + Node pi agent sidecar","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0003-agent-in-main-process.md","filePath":"adr/0003-agent-in-main-process.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0003-agent-in-main-process.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0003-hybrid-runtime-—-rust-host-core-node-pi-agent-sidecar" tabindex="-1">ADR 0003: Hybrid runtime — Rust host core + Node pi agent sidecar <a class="header-anchor" href="#adr-0003-hybrid-runtime-—-rust-host-core-node-pi-agent-sidecar" aria-label="Permalink to &quot;ADR 0003: Hybrid runtime — Rust host core + Node pi agent sidecar&quot;">​</a></h1><ul><li>Status: Superseded in part by ADR 0010 / ADR 0011</li><li>Date: 2026-07-25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>An all-in-main agent loop gave no strong systems backend, no isolated native capability, and no privilege boundary around host work.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>A Rust host core owns host services, the tool sandbox, persistence adapters, and privileged operations; a Node <code>pi-ai</code> + <code>pi-agent-core</code> sidecar stays the agent loop; Electron main is a thin orchestrator between renderer IPC and both.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Stronger native foundation and privilege boundary; the pi ecosystem stays.</li><li>More integration complexity and a stable local RPC across three processes.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0003-agent-in-main-process.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0003AgentInMainProcess = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0003AgentInMainProcess as default
};

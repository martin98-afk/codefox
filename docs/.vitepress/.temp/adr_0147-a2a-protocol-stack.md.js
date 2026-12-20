import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0147: A2A Protocol Stack for Subagent Coordination","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0147-a2a-protocol-stack.md","filePath":"adr/0147-a2a-protocol-stack.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0147-a2a-protocol-stack.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0147-a2a-protocol-stack-for-subagent-coordination" tabindex="-1">ADR 0147: A2A Protocol Stack for Subagent Coordination <a class="header-anchor" href="#adr-0147-a2a-protocol-stack-for-subagent-coordination" aria-label="Permalink to &quot;ADR 0147: A2A Protocol Stack for Subagent Coordination&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0165</li><li>Date: 2026-09-02</li><li>Related: D277, D318, D321, ADR 0062, ADR 0089, ADR 0100, ADR 0162, ADR 0164, E2E-165, E2E-165b, E2E-165c, E2E-165d</li><li>Supersedes: ADR 0138 and ADR 0140</li><li>Amended by: ADR 0162 (lifts same-context-only addressing), ADR 0164 (parents register as <code>kind: &quot;parent&quot;</code>)</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0138 and ADR 0140 kept subagent coordination inside the Node sidecar, where messages were fire-and-forget with no durable history, typed payloads, discovery, or authorization beyond a runtime-supplied sender name.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Replace peer messaging with an A2A stack brokered in Rust host-core: each subagent is an A2A client over the existing stdio JSON-RPC transport through a new <code>a2a.*</code> method domain, with an in-memory agent card registry, durable <code>a2a_tasks</code> state machines, typed <code>TextPart</code> / <code>FilePart</code> / <code>DataPart</code> payloads, counterpart-based event routing, and host-minted per-agent capability tokens, while one subagent tool <code>A2A</code> replaces <code>Peer</code>.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Coordination became durable and typed, and the forged-sender invariant held because the token never reached the model.</li><li>Protocol v10 and schema v12 broke compatibility for older hosts.</li></ul><p>Superseded by <a href="./0165-withdraw-a2a-peer-stack">ADR 0165</a>.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0147-a2a-protocol-stack.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0147A2aProtocolStack = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0147A2aProtocolStack as default
};

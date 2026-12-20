import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0162: Cross-session A2A addressing","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0162-cross-session-a2a-addressing.md","filePath":"adr/0162-cross-session-a2a-addressing.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0162-cross-session-a2a-addressing.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0162-cross-session-a2a-addressing" tabindex="-1">ADR 0162: Cross-session A2A addressing <a class="header-anchor" href="#adr-0162-cross-session-a2a-addressing" aria-label="Permalink to &quot;ADR 0162: Cross-session A2A addressing&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0165</li><li>Date: 2026-09-05</li><li>Related: ADR 0062, ADR 0089, ADR 0147, ADR 0164, D318, D277</li><li>Amends: ADR 0147. The local A2A broker, capability-token auth, typed parts, durable task lifecycle, and parent-cannot-call-A2A boundary are unchanged. Same-context-only addressing is lifted.</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0147 bound every A2A agent to <code>contextId = sessionId</code> and refused cross-context discovery, send, and task access with <code>A2A_CROSS_CONTEXT_DENIED</code>, even though the broker is already process-global and peer ids are only unique per session.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Allow A2A discovery and addressing across sessions on the same host. Each Agent Card carries <code>contextId</code> so a delegate can tell peers apart, task access becomes membership in <code>requesterName</code> / <code>agentName</code>, <code>A2A_UNKNOWN_AGENT</code> covers strangers, <code>A2A_CROSS_CONTEXT_DENIED</code> remains a documented but unproduced code, live peer ids are uniquified at registration, and <code>a2a.task.event</code> / <code>a2a.push</code> carry <code>recipientContextId</code> so a session runtime only delivers its own events.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Superseded by ADR 0165. Cross-session discovery, the unique live peer ids, and the <code>recipientContextId</code> event shape were kept; nested delegation and any network A2A binding remained out of scope, with parent-to-parent A2A decided in ADR 0164.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0162-cross-session-a2a-addressing.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0162CrossSessionA2aAddressing = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0162CrossSessionA2aAddressing as default
};

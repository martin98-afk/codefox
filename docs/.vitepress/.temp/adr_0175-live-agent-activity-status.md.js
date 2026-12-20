import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0175: Explain quiet active turns with live agent activity status","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0175-live-agent-activity-status.md","filePath":"adr/0175-live-agent-activity-status.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0175-live-agent-activity-status.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0175-explain-quiet-active-turns-with-live-agent-activity-status" tabindex="-1">ADR 0175: Explain quiet active turns with live agent activity status <a class="header-anchor" href="#adr-0175-explain-quiet-active-turns-with-live-agent-activity-status" aria-label="Permalink to &quot;ADR 0175: Explain quiet active turns with live agent activity status&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-07</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The transcript shows a compact <code>Working…</code> row before the first model or tool event, but a provider request can spend a long interval before that event, and a retry backoff or a parent-side delegated-task wait carries no row at all. The only signals were the Stop button and a local timer, so users could not tell a normal wait from a retry or a delegation wait (issue #56).</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Extend the normalized <code>status</code> event with an optional runtime-owned <code>AgentActivity</code> value. <code>starting</code> covers the prompt handoff, <code>waiting-model</code> runs from issuing a provider request until the first assistant event, <code>retrying</code> covers an abortable backoff and carries the attempt number and delay, and <code>waiting-subagents</code> covers parent-side convergence with the number of running targets. The sidecar emits these from the boundaries that already own provider requests, retry delays, and delegation waits, and clears them when output starts or the turn terminates. The renderer keeps the latest status per session and renders a compact localized inline row with a monotonic phase timer; it claims no completion percentage and leaves Stop and abort semantics alone.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A quiet turn explains its runtime-owned wait without duplicate progress chrome, and a retry backoff becomes observable while staying cancellable.</li><li>Status is keyed by session id and cleared on terminal events and deletion, so session switching stays isolated.</li><li>The protocol stays coarse: provider internals and child-agent events remain out of the renderer unless they explain one of these waits.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0175-live-agent-activity-status.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0175LiveAgentActivityStatus = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0175LiveAgentActivityStatus as default
};

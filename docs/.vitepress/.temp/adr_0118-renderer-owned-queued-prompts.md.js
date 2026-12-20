import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0118: Keep queued prompts renderer-owned and stop runs at turn boundaries","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0118-renderer-owned-queued-prompts.md","filePath":"adr/0118-renderer-owned-queued-prompts.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0118-renderer-owned-queued-prompts.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0118-keep-queued-prompts-renderer-owned-and-stop-runs-at-turn-boundaries" tabindex="-1">ADR 0118: Keep queued prompts renderer-owned and stop runs at turn boundaries <a class="header-anchor" href="#adr-0118-keep-queued-prompts-renderer-owned-and-stop-runs-at-turn-boundaries" aria-label="Permalink to &quot;ADR 0118: Keep queued prompts renderer-owned and stop runs at turn boundaries&quot;">​</a></h1><ul><li>Status: Accepted (Implemented 2026-08-24)</li><li>Date: 2026-08-24</li><li>Related: Issue #11, ADR 0073</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The host enforces one running turn per session, so disabling the composer during that turn forces users to stall or abort a useful reply before giving the next instruction. Storing a second prompt in host-core would add replay and lifecycle ownership that a transient queue does not need.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The renderer owns an in-memory FIFO queue keyed by session id, where each item holds its visible prompt and composer draft snapshot so file references stay independently removable; the queue is never persisted and is discarded on restart or session deletion. Send and Stop coexist while a run is active: Send appends a queue item, the renderer drains one item at a time after the owning session receives <code>agent_end</code> via <code>agent/prompt</code>, and Send-first moves its item to the head and calls the additive <code>agent/stop</code> IPC, which maps to pi-agent-core&#39;s <code>finishTurn</code> so the durable turn closes as <code>completed</code>. Immediate abort stays separate and leaves queued items untouched.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users queue next-turn instructions during a long run, and Send gets next-boundary semantics without a second durable turn or an <code>AGENT_BUSY</code> race.</li><li>Queue contents are lost on restart by design.</li><li>Graceful stop is only as precise as the pi-agent-core boundary, which lets an active provider stream finish.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0118-renderer-owned-queued-prompts.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0118RendererOwnedQueuedPrompts = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0118RendererOwnedQueuedPrompts as default
};

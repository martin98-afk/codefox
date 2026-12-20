import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0138: Subagent Peer Messaging","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0138-subagent-peer-messaging.md","filePath":"adr/0138-subagent-peer-messaging.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0138-subagent-peer-messaging.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0138-subagent-peer-messaging" tabindex="-1">ADR 0138: Subagent Peer Messaging <a class="header-anchor" href="#adr-0138-subagent-peer-messaging" aria-label="Permalink to &quot;ADR 0138: Subagent Peer Messaging&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0147</li><li>Date: 2026-08-31</li><li>Related: ADR 0062, ADR 0089, ADR 0100, ADR 0140, ADR 0147, D201, D277</li><li>Amends: nothing. ADR 0062&#39;s parent-only integration point and ADR 0089&#39;s background delegation lifecycle are both preserved; this adds an opt-in sibling channel beside them.</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Delegates only talked to the parent, so concurrent workers could not correct a stale premise, disprove a shared assumption, or share a fact before each of them paid for the same search, while routing notes through the parent was blocked by <code>TaskWait</code> and would defeat the point of delegation.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Add a session-scoped <code>SubagentMailbox</code> with three opt-in, delegate-only tools — <code>PeerSend</code>, <code>PeerInbox</code>, and <code>PeerWait</code> — addressed by per-delegation peer id, with the sender bound at spawn time, bounded message and send counts, destructive draining, and membership tied to running delegates.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Superseded by ADR 0147, which removed the in-process mailbox and these tools in favor of the A2A stack: a host-core broker with durable tasks, typed message parts, agent-card discovery, and capability-token authorization. The invariants this record froze carry forward unchanged — no forged sender, delegate-only tools, and departed delegates leave the mailbox — and the coordination failures it documented are what A2A now addresses.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0138-subagent-peer-messaging.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0138SubagentPeerMessaging = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0138SubagentPeerMessaging as default
};

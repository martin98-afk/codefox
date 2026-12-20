import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0140: Fold the Three Peer Tools Into One Peer Tool","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0140-peer-tool-consolidation.md","filePath":"adr/0140-peer-tool-consolidation.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0140-peer-tool-consolidation.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0140-fold-the-three-peer-tools-into-one-peer-tool" tabindex="-1">ADR 0140: Fold the Three Peer Tools Into One <code>Peer</code> Tool <a class="header-anchor" href="#adr-0140-fold-the-three-peer-tools-into-one-peer-tool" aria-label="Permalink to &quot;ADR 0140: Fold the Three Peer Tools Into One \`Peer\` Tool&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0147</li><li>Date: 2026-08-31</li><li>Deciders: PI-Desktop core</li><li>Related: D277, ADR 0138, ADR 0062, ADR 0089, ADR 0147, <code>03-runtime/02-agent-runtime.md</code> §5f, E2E-165, E2E-165b</li><li>Amends: ADR 0138 clauses 2 and 3; the mailbox semantics, caps, and every other boundary ADR 0138 established stay unchanged.</li></ul><blockquote><p>Superseded by ADR 0147, which replaces the single <code>Peer</code> tool with the <code>A2A</code> tool (actions <code>discover | send | get | wait | cancel</code>) against a host-core A2A broker. Retained because the counting argument for one tool over three carries into that surface, and <code>SUBAGENT_A2A_TOOLS = [&quot;A2A&quot;]</code> directly succeeds the <code>SUBAGENT_PEER_TOOLS = [&quot;Peer&quot;]</code> mapping defined here.</p></blockquote><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0138 introduced peer messaging as three delegate-only tools — <code>PeerSend</code>, <code>PeerInbox</code>, and <code>PeerWait</code> — so an opting-in delegate declared three names for one capability, inflating declared tool counts and the parent&#39;s <code>Task</code> catalog. The operations are mutually exclusive per call, which is the shape an <code>action</code> parameter serves.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Fold them into one <strong><code>Peer</code></strong> tool selected by a required <code>action</code> of <code>send</code>, <code>inbox</code>, or <code>wait</code>. <code>SUBAGENT_PEER_TOOLS</code> became <code>[&quot;Peer&quot;]</code>, an omitted or unknown <code>action</code> fell back to the never-blocking <code>inbox</code>, and the tool stayed built per delegate, closed over the runtime-supplied peer id, and absent from <code>toolCatalog</code>.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0140-peer-tool-consolidation.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0140PeerToolConsolidation = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0140PeerToolConsolidation as default
};

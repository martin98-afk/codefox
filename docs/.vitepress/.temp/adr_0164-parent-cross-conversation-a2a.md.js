import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0164: Parent agents collaborate across conversations","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0164-parent-cross-conversation-a2a.md","filePath":"adr/0164-parent-cross-conversation-a2a.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0164-parent-cross-conversation-a2a.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0164-parent-agents-collaborate-across-conversations" tabindex="-1">ADR 0164: Parent agents collaborate across conversations <a class="header-anchor" href="#adr-0164-parent-agents-collaborate-across-conversations" aria-label="Permalink to &quot;ADR 0164: Parent agents collaborate across conversations&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0165</li><li>Date: 2026-09-05</li><li>Amends: ADR 0147 (parent must not call <code>A2A</code>) and ADR 0162 (no messaging with the parent). Subagent sibling coordination is unchanged.</li><li>Related: D321, D318, ADR 0147, ADR 0162, ADR 0062</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0147 kept <code>A2A</code> out of the parent catalog so a parent could not open a second channel to its own delegates, and ADR 0162 then let subagents reach peers in other sessions but not the parent. Users wanted two sidebar conversations to coordinate, not two nested workers.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Each Agent-mode session runtime registered a parent A2A agent for its lifetime, <code>A2A</code> became a core Agent-mode parent tool, kinds stayed separate so parents and subagents could not address each other, inbound notes joined the next parent turn as an inbox prefix, and reachability followed runtime lifetime.</p><h2 id="superseded" tabindex="-1">Superseded <a class="header-anchor" href="#superseded" aria-label="Permalink to &quot;Superseded&quot;">​</a></h2><p>ADR 0165 withdrew the whole A2A / Peer coordination stack, including the parent agent card, the <code>A2A</code> tool, the broker, and the <code>a2a.*</code> RPC domain, and restored <code>Task*</code> reports as the only delegate coordination channel.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0164-parent-cross-conversation-a2a.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0164ParentCrossConversationA2a = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0164ParentCrossConversationA2a as default
};

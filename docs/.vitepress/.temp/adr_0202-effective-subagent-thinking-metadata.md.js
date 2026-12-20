import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0202: Expose Effective Subagent Thinking Metadata","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0202-effective-subagent-thinking-metadata.md","filePath":"adr/0202-effective-subagent-thinking-metadata.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0202-effective-subagent-thinking-metadata.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0202-expose-effective-subagent-thinking-metadata" tabindex="-1">ADR 0202: Expose Effective Subagent Thinking Metadata <a class="header-anchor" href="#adr-0202-expose-effective-subagent-thinking-metadata" aria-label="Permalink to &quot;ADR 0202: Expose Effective Subagent Thinking Metadata&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-09</li><li>Related: ADR 0062, ADR 0089, ADR 0144, ADR 0194, D369</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Delegation cards receive the provider/model chosen for each <code>Task</code> run but not the thinking level the runtime actually passed to that delegate. That level can differ from the parent or definition setting after inheritance and capability clamping, and the renderer cannot infer it consistently for live, restored, and parallel delegations.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Resolve the delegate&#39;s effective thinking selection once, immediately before building <code>SubagentRun</code>, through the same binding and clamping path that controls the request. Report <code>modelId</code> and <code>thinkingLevel</code> in the immediate <code>Task</code> result, in <code>SubagentRunResult</code>, and in lifecycle snapshots (<code>TaskWait</code>, <code>TaskList</code>, <code>TaskStop</code>), keeping <code>omit</code> as an explicit no-override value. Delegation nodes and the side-dock identity header render that model with a localized thinking label, suppressing the label for <code>off</code>, <code>omit</code>, or unknown values instead of deriving one from the parent session or the definition.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>One runtime-owned source of truth covers live and restored cards, and parallel delegates can differ without cross-talk.</li><li>Narrow layouts stay bounded while the full label reaches the accessible name.</li><li><code>omit</code> shows no concrete level, because the adapter default is not a canonical thinking value.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0202-effective-subagent-thinking-metadata.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0202EffectiveSubagentThinkingMetadata = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0202EffectiveSubagentThinkingMetadata as default
};

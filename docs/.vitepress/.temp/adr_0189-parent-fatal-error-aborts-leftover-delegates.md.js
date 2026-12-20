import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0189: Parent fatal error aborts leftover delegates","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0189-parent-fatal-error-aborts-leftover-delegates.md","filePath":"adr/0189-parent-fatal-error-aborts-leftover-delegates.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0189-parent-fatal-error-aborts-leftover-delegates.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0189-parent-fatal-error-aborts-leftover-delegates" tabindex="-1">ADR 0189: Parent fatal error aborts leftover delegates <a class="header-anchor" href="#adr-0189-parent-fatal-error-aborts-leftover-delegates" aria-label="Permalink to &quot;ADR 0189: Parent fatal error aborts leftover delegates&quot;">​</a></h1><ul><li>Status: Superseded by <a href="./async-background-task-and-subagent-scheduling">async-background-task-and-subagent-scheduling</a></li><li>Date: 2026-09-08</li><li>Related: ADR 0166, ADR 0089, D352, D328</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Under the former within-turn delegation model (D328 / ADR 0166), a terminal parent error left running delegates attached to <code>isRunning</code>, blocking Continue with <code>AGENT_BUSY</code>.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The original decision aborted leftover delegates on terminal parent errors and on subsequent prompt epochs. It is superseded by <a href="./async-background-task-and-subagent-scheduling">Decoupled Cross-Turn Background Task and Subagent Scheduling</a>, which decouples subagents into a process-level <code>SubagentScheduler</code> that survives main turn completion, fatal parent errors, and turn-scoped aborts while keeping the main session idle for user input.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>See <a href="./async-background-task-and-subagent-scheduling">async-background-task-and-subagent-scheduling</a> for the current cross-turn lifecycle and dual Stop semantics.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0189-parent-fatal-error-aborts-leftover-delegates.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0189ParentFatalErrorAbortsLeftoverDelegates = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0189ParentFatalErrorAbortsLeftoverDelegates as default
};

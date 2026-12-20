import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0052: Plan operating state and approval boundary","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0052-plan-operating-state-and-approval-boundary.md","filePath":"adr/0052-plan-operating-state-and-approval-boundary.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0052-plan-operating-state-and-approval-boundary.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0052-plan-operating-state-and-approval-boundary" tabindex="-1">ADR 0052: Plan operating state and approval boundary <a class="header-anchor" href="#adr-0052-plan-operating-state-and-approval-boundary" aria-label="Permalink to &quot;ADR 0052: Plan operating state and approval boundary&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0053</li><li>Date: 2026-07-30</li><li>Related: ADR 0061, ADR 0064, D188</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The former product selector described Chat and Agent as two tool profiles, which left planning ambiguous: a plan could read as a second agent, a planner model, or a read-only permission mode. The workflow needed one pi Agent that inspects a task, submits a structured plan, waits for a separate user decision, and only then continues.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The selector became exactly <code>Agent | Plan</code> over one Agent per session, with the durable session mode <code>agent | plan</code> owned by Rust host-core. Plan exposed <code>Read</code>, <code>Glob</code>, <code>Grep</code>, <code>BrowserPreview</code>, permission-mode-governed <code>Bash</code>, and <code>ExitPlanMode</code>, and denied <code>Write</code>, <code>Edit</code>, and every plugin tool. Approval was a separate host-owned <code>plan_approvals</code> transaction driven by the <code>plans.pending</code> and <code>plans.resolve</code> RPCs, shipped with a schema v8 migration and protocol v7.</p><p>ADR 0053 supersedes this checkpoint. It keeps one Agent and a durable mode but replaces the structured proposal and request-changes flow with immutable host-written <code>.pi/plan/*.md</code> artifacts, approve/reject-only resolution, the existing <code>plan_approvals</code> artifact and execution fields, and a startup interruption fence with no replay. Context compaction left the Plan tool list under ADR 0061 and returned as <code>new_context</code> under ADR 0064.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Renderer or sidecar mode state could never authorize a tool; Rust owned the durable transition.</li><li>The migration, protocol, and pending-approval details are historical; current Plan behavior follows ADR 0053.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0052-plan-operating-state-and-approval-boundary.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0052PlanOperatingStateAndApprovalBoundary = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0052PlanOperatingStateAndApprovalBoundary as default
};

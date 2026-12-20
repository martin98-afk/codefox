import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0312: Session-scoped Todo checklist","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0312-session-scoped-todo-checklist.md","filePath":"adr/0312-session-scoped-todo-checklist.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0312-session-scoped-todo-checklist.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0312-session-scoped-todo-checklist" tabindex="-1">ADR 0312: Session-scoped Todo checklist <a class="header-anchor" href="#adr-0312-session-scoped-todo-checklist" aria-label="Permalink to &quot;ADR 0312: Session-scoped Todo checklist&quot;">​</a></h1><ul><li>Status: Accepted for implementation</li><li>Date: 2026-09-29</li><li>Related: Issue #1177</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Multi-step Agent work needs a durable, ordered, session-scoped checklist that survives restart and stays isolated from Plan/Goal contract negotiation and delegated subagent calls, without making the renderer a second source of truth.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>TodoWrite</code> is an Agent-only builtin tool whose arguments carry the complete ordered checklist, validated by host-core, which owns persistence in SQLite schema v21: <code>session_todo</code> stores the rows while <code>sessions.todo_revision</code> and <code>sessions.todo_updated_at</code> order populated and empty snapshots, each write replacing the rows and incrementing the revision in one transaction. The call is authorized against the calling session and its running turn inside that transaction, the host emits <code>todos.changed</code> only after commit, and <code>todos.get</code> serves the committed snapshot, which the renderer keys by session id and filters by revision. The Composer TodoDock shows bounded progress and the complete ordered list scrolled inside its own box, and remote RACP sessions stay local-only because RACP v1 has no Todo snapshot operation.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Empty checklist writes stay observable through revision advancement, session deletion cascades the rows, and forks start empty.</li><li>Plan, Goal, delegated, plugin, and MCP paths cannot write the checklist through this contract.</li><li>Context-compaction injection and remote parity are deferred, the latter needing an additive RACP contract.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0312-session-scoped-todo-checklist.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0312SessionScopedTodoChecklist = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0312SessionScopedTodoChecklist as default
};

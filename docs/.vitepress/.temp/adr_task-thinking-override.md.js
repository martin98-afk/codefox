import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Per-delegation thinking override on Task","description":"","frontmatter":{},"headers":[],"relativePath":"adr/task-thinking-override.md","filePath":"adr/task-thinking-override.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/task-thinking-override.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-per-delegation-thinking-override-on-task" tabindex="-1">ADR: Per-delegation thinking override on Task <a class="header-anchor" href="#adr-per-delegation-thinking-override-on-task" aria-label="Permalink to &quot;ADR: Per-delegation thinking override on Task&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-12-09</li><li>Related: ADR 0194, ADR 0202, ADR 0144</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p><code>Task</code> can override a delegate&#39;s model for one run, but its thinking level is only selected by the resolved model pin, the subagent definition, or the parent session. A parent cannot raise or lower reasoning for one bounded delegation, and <code>model</code> alone cannot express that intent. ADR 0202 already reports the effective delegate level, so the runtime has a single observable source of truth for this value.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>Task</code> accepts an optional <code>thinkingLevel</code> using the subagent selector values: canonical levels plus <code>omit</code>. The override wins over the selected model pin, the definition, and the parent session, then passes through the same capability clamping as every other subagent thinking selection. <code>omit</code> remains an explicit no-override choice and stays in force when a delegate moves to a fallback model. A resume cannot change the thinking level because it cannot change the original role, model selection, or permissions.</p><p>The effective level continues to appear in the immediate <code>Task</code> result and in <code>TaskWait</code> / <code>TaskList</code> / <code>TaskStop</code> snapshots (ADR 0202). Invalid values and a resume override return tool errors instead of silently falling back.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A parent can choose reasoning depth per delegation without editing a definition or changing the session.</li><li>Existing definitions and sessions keep their inheritance behavior when the parameter is absent.</li><li>Fallback pins cannot silently undo an explicit per-run thinking choice.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/task-thinking-override.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const taskThinkingOverride = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  taskThinkingOverride as default
};

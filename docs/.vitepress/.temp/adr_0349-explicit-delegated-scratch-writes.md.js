import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0349: Bind delegated scratch writes to the current session","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0349-explicit-delegated-scratch-writes.md","filePath":"adr/0349-explicit-delegated-scratch-writes.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0349-explicit-delegated-scratch-writes.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0349-bind-delegated-scratch-writes-to-the-current-session" tabindex="-1">ADR 0349: Bind delegated scratch writes to the current session <a class="header-anchor" href="#adr-0349-bind-delegated-scratch-writes-to-the-current-session" aria-label="Permalink to &quot;ADR 0349: Bind delegated scratch writes to the current session&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-12-16</li><li>Related: D114, <a href="./0062-bounded-subagents-behind-a-task-tool">ADR 0062</a>, issues #2815 and #2820</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A project delegate could write temporary files in session scratch until the parent narrowed its writes with <code>Task.scope.write</code>. A workspace-only scope forced the parent to stage the report in the project instead. Treating every absolute scope entry as a trusted root would bypass host containment.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Host-core binds a second, independent set of grants to the session scratch directory derived from the host data directory and the durable session ID. Only explicit absolute entries can select it. A workspace grant never flows into a managed root, even if the project contains the data directory.</p><p>Resolve the advertised path against the canonical data directory without following or creating the scratch entries. Use the same checked address for review and recheck it at mutation. The pinned, no-follow directory walk may initialize the scratch base and session directory only for an authorized creation. It cannot create arbitrary parents outside the grant.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Parents can read a delegated report without a project change. Scratch review evidence is not reversible. Scoped moves stay within one root: a scratch source must not exempt a workspace destination from its permission prompt. No new tool field, persisted grant, change of role or remote capability is required. A special scratch token was rejected because the parent already knows the absolute address and can name an individual file.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0349-explicit-delegated-scratch-writes.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0349ExplicitDelegatedScratchWrites = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0349ExplicitDelegatedScratchWrites as default
};

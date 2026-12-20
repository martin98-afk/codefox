import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0017: Remove composer workspace context rail","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0017-remove-composer-workspace-context-rail.md","filePath":"adr/0017-remove-composer-workspace-context-rail.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0017-remove-composer-workspace-context-rail.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0017-remove-composer-workspace-context-rail" tabindex="-1">ADR 0017: Remove composer workspace context rail <a class="header-anchor" href="#adr-0017-remove-composer-workspace-context-rail" aria-label="Permalink to &quot;ADR 0017: Remove composer workspace context rail&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-26</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>D056, D066, D067, and D087 attached a rail to the composer showing the current project, a Local label, and best-effort Git branch metadata. The project entry duplicated navigation already in the home hero, sidebar, and Projects destination, and Local and branch were passive: the renderer showed <code>main</code> when detection returned nothing.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Neither composer variant renders project, Local, or branch chrome, and the composer shell reserves no height, seam, separator, or elevation for it.</p><p>Presentation only: project selection, active-workspace persistence, session project binding, Git branch detection, Projects metadata, and workspace-scoped tools keep working through their existing non-composer surfaces.</p><p>This supersedes the workspace-chip and context-rail portions of D052, D055, D056, D066, D067, and D087; it is D095 in baseline 0.4.4.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The composer is one prompt surface in every workspace state and loses its composer-local project shortcut.</li><li>Branch metadata stays visible where Projects uses it, without a misleading composer fallback.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep the complete rail: rejected, two values were passive and the project action duplicated navigation.</li><li>Keep only the project action: rejected, it preserves composer chrome for an action the shell already offers.</li><li>Hide the rail in one variant only: rejected, the layouts would differ and the prompt surface would shift when a transcript starts.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0017-remove-composer-workspace-context-rail.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0017RemoveComposerWorkspaceContextRail = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0017RemoveComposerWorkspaceContextRail as default
};

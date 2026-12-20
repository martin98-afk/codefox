import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0143: Make Session Titles User-Renamable","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0143-user-renamable-session-titles.md","filePath":"adr/0143-user-renamable-session-titles.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0143-user-renamable-session-titles.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0143-make-session-titles-user-renamable" tabindex="-1">ADR 0143: Make Session Titles User-Renamable <a class="header-anchor" href="#adr-0143-make-session-titles-user-renamable" aria-label="Permalink to &quot;ADR 0143: Make Session Titles User-Renamable&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-01</li><li>Related: Issue #27</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Tasks are durable sessions, but their labels come from the default title and the first-prompt auto-title flow, so a task with accumulated history has no stable, recognizable label in the sidebar, Project archive, topbar, or search results.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Treat a task name as session metadata and expose one shared rename dialog, opened from the Sidebar session menu and the Project archive task row. It trims input, accepts 1–80 Unicode code points, keeps Save unavailable while empty, and the host validates the same rules so direct IPC callers cannot persist invalid titles.</p><p>Renaming updates <code>sessions.title</code> and marks its host-owned <code>title_source</code> as <code>manual</code>, without touching the transcript, message count, project binding, empty-session predicate, or <code>updated_at</code>. Auto-titles compare-and-set against the automatic title, so a manual rename wins the race and only a <code>manual</code> title opts out of automatic replacement.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A task can be renamed from both primary navigation and the project index, and the new title appears there after the local store update and across restart.</li><li>Renaming cannot move a task in recent-activity order or alter agent context.</li><li>One host-side contract serves the renderer and future clients.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Rename only from the topbar — rejected: the task is discoverable elsewhere before it is opened.</li><li>Rename the project record — rejected: the request is about one task.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0143-user-renamable-session-titles.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0143UserRenamableSessionTitles = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0143UserRenamableSessionTitles as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0236: Restore Archived Projects When Session Import Adds a Bound Session","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0236-restore-archived-project-on-session-import.md","filePath":"adr/0236-restore-archived-project-on-session-import.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0236-restore-archived-project-on-session-import.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0236-restore-archived-projects-when-session-import-adds-a-bound-session" tabindex="-1">ADR 0236: Restore Archived Projects When Session Import Adds a Bound Session <a class="header-anchor" href="#adr-0236-restore-archived-projects-when-session-import-adds-a-bound-session" aria-label="Permalink to &quot;ADR 0236: Restore Archived Projects When Session Import Adds a Bound Session&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-12</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Project archive state lives in renderer-local sidebar metadata, while session import completes in the host. An import can create or reuse a durable project and bind a new session to it without touching that metadata, so the session exists but its project stays hidden and the import looks failed (issue #250).</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Core and plugin imports refresh the session list with an explicit import flag. The renderer compares session ids across that refresh, collects normalized paths of newly added project-bound sessions, and un-archives only matching project metadata. Pathless sessions, skipped imports, historical plugin paths without an active binding, and ordinary refreshes never change archive state. The host project model, IPC channels, plugin SDK, storage schema, and persisted formats are unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Imported sessions are immediately visible in the default project view.</li><li>Unrelated archived projects stay hidden, including after restart.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Persist an archived column on host projects: rejected because archive is a renderer preference and the schema change would widen the migration surface.</li><li>Un-archive on every session refresh: rejected because it silently undoes deliberate archive choices.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0236-restore-archived-project-on-session-import.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0236RestoreArchivedProjectOnSessionImport = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0236RestoreArchivedProjectOnSessionImport as default
};

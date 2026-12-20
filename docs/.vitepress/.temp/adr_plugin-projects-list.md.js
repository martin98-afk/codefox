import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Read-only durable project enumeration for plugins","description":"","frontmatter":{},"headers":[],"relativePath":"adr/plugin-projects-list.md","filePath":"adr/plugin-projects-list.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/plugin-projects-list.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-read-only-durable-project-enumeration-for-plugins" tabindex="-1">ADR: Read-only durable project enumeration for plugins <a class="header-anchor" href="#adr-read-only-durable-project-enumeration-for-plugins" aria-label="Permalink to &quot;ADR: Read-only durable project enumeration for plugins&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-10-30</li><li>Related: <a href="https://github.com/vastsa/PI-Desktop/issues/1996" target="_blank" rel="noreferrer">Issue 1996</a>, <a href="./0201-plugin-project-ids-and-session-refresh">ADR 0201</a>, <a href="./0263-project-folder-roots-for-plugin-views">ADR 0263</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Plugins can observe the visible workspace but cannot enumerate durable projects, so a project picker depends on the selected session and group identities cannot identify standalone database rows, although the Host owns both the project index and the logical group metadata.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Add <code>pi.projects.list()</code> and the equivalent panel bridge channel. Electron main projects the Host <code>projects.list</code> response into metadata, enriching a row from the group whose primary path matches it, with one entry per database row and secondary rows keeping their own path and identity.</p><p><code>projectId</code> is the decimal string form of <code>projects.id</code> without a prefix: it matches the identity <code>pi.project.create</code> returns and is stable for the row&#39;s lifetime, while <code>workspace.get().projectId</code> still means a logical group id. The API exposes only ids, names, and registered paths, so it needs no new permission and changes no workspace, binding, filesystem scope, or creation gate.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Plugins can build project pickers with no selected project; the addition is backward compatible, needs no migration, and never authorizes reading those paths.</p><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Extending <code>workspace.get</code>: conflates selection with enumeration.</li><li>Returning groups alone, or deriving identity from a path: the first omits distinct rows and the second changes on rename.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/plugin-projects-list.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const pluginProjectsList = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  pluginProjectsList as default
};

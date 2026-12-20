import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0294: Project archive is a list + inspector workbench","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0294-project-archive-list-inspector.md","filePath":"adr/0294-project-archive-list-inspector.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0294-project-archive-list-inspector.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0294-project-archive-is-a-list-inspector-workbench" tabindex="-1">ADR 0294: Project archive is a list + inspector workbench <a class="header-anchor" href="#adr-0294-project-archive-is-a-list-inspector-workbench" aria-label="Permalink to &quot;ADR 0294: Project archive is a list + inspector workbench&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-20</li><li>Related: D133, D257, D455, E2E-038</li><li>Amends: D267 / D168 (row anatomy and inline expansion)</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>D267 collapsed Project archive into one workbench with in-panel Pinned, All projects, and Archived groups, but each row still carried a disclosure control, two metadata lines, tags, a hover action pair, and an inline session list. Adding projects made the destination hard to scan, expanding a row pushed the rest of the index, and clicking a name activated the project and left Settings.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The intro and toolbar stay: one description line, Recent or Name sort, search with a live match count, and Add project, with no hero or page-level counters (D267). The expanding list becomes a list plus inspector: Pinned, All projects, and Archived stay labelled regions with per-section counts, and compact rows show the color glyph, name, one status tag, session count, and relative time. A click or ArrowUp/ArrowDown selects a row and keeps Settings open, while double-click, Enter, or the inspector Open action activates the project and returns to chat. The inspector owns management in one column under the selected row at full content width — folders, chats, New task, and the existing menu — with no side-by-side pane and no visibility toggle (D133). Search still matches session titles. Everything is renderer-local: no IPC, storage, or protocol change, and explicitly activating an archived project clears its presentation state while mere selection does not.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Compact rows stay scannable and only the selected project opens its full-width detail.</li><li>A single click no longer leaves Settings, so the chat path is Open, double-click, Enter, or opening one of its sessions.</li><li>Source-contract tests now cover the workbench and the extracted <code>project-archive</code> helpers.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0294-project-archive-list-inspector.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0294ProjectArchiveListInspector = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0294ProjectArchiveListInspector as default
};

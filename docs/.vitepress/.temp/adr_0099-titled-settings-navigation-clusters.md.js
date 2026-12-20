import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0099: Add titled visual clusters to the Settings directory","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0099-titled-settings-navigation-clusters.md","filePath":"adr/0099-titled-settings-navigation-clusters.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0099-titled-settings-navigation-clusters.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0099-add-titled-visual-clusters-to-the-settings-directory" tabindex="-1">ADR 0099: Add titled visual clusters to the Settings directory <a class="header-anchor" href="#adr-0099-add-titled-visual-clusters-to-the-settings-directory" aria-label="Permalink to &quot;ADR 0099: Add titled visual clusters to the Settings directory&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-18</li><li>Related: D238, D241, ADR 0096</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The Settings rail is a flat, searchable directory of eight destinations whose unbroken list is visually dense, and the previous visual-only spacing used divider lines that were easy to lose against the dark rail and named nothing.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The destination index stays flat and keeps its order, IDs, search behavior, and ownership; four localized, non-interactive headings are rendered above the existing row clusters, with muted typography and whitespace instead of dividers:</p><ul><li>Personal / 个人: Basics, AI, Shortcuts</li><li>Agent / 智能体: Instructions, Model configuration</li><li>Workspace / 工作区: Import, Project archive</li><li>About / 关于: Info</li></ul><p>Search still filters one flat index, and a cluster and its heading disappear when no destination remains in it.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The rail gains scan landmarks without another interactive navigation level, in both supported UI locales.</li><li>Grouping no longer depends on border contrast, and destination ordering and deep-link behavior stay stable.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Use divider lines between groups: low-salience in dark mode and they name nothing.</li><li>Add interactive nested navigation: the groups own no additional state.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0099-titled-settings-navigation-clusters.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0099TitledSettingsNavigationClusters = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0099TitledSettingsNavigationClusters as default
};

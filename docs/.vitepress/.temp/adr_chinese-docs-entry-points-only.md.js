import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Chinese documentation keeps entry points only","description":"","frontmatter":{},"headers":[],"relativePath":"adr/chinese-docs-entry-points-only.md","filePath":"adr/chinese-docs-entry-points-only.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/chinese-docs-entry-points-only.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-chinese-documentation-keeps-entry-points-only" tabindex="-1">ADR: Chinese documentation keeps entry points only <a class="header-anchor" href="#adr-chinese-documentation-keeps-entry-points-only" aria-label="Permalink to &quot;ADR: Chinese documentation keeps entry points only&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-11-16</li><li>Related: amends ADR 0079</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0079 required a path-for-path Simplified Chinese companion for every page under <code>docs/spec/</code>, enforced by <code>pnpm docs:check</code>. The specification tree now holds roughly 4.5 MB of English text, so the mirror doubled the documentation that every behavior change had to edit.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The Chinese site keeps only its orientation entry points:</p><ul><li><code>zh-CN/index.md</code> (home), <code>zh-CN/guide/*</code> (guides), <code>zh-CN/plugin-development.md</code> (plugin authoring), <code>zh-CN/adr/index.md</code> (ADR map), and <code>zh-CN/spec/README.md</code> (specification index).</li><li>Every other specification and ADR page is English only.</li><li><code>check-locales.mjs</code> requires the specification index and the plugin guide mirrors.</li><li>The VitePress sidebar for the Chinese specification index lists the English specification pages.</li></ul><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A behavior-changing English specification edit no longer requires a Chinese companion edit.</li><li>Chinese readers move to English at the specification detail level, the trade-off ADR 0079 rejected; the maintenance cost now outweighs it.</li><li>Removed Chinese pages remain available in git history.</li></ul><h2 id="alternatives-considered" tabindex="-1">Alternatives considered <a class="header-anchor" href="#alternatives-considered" aria-label="Permalink to &quot;Alternatives considered&quot;">​</a></h2><ul><li>Keep the full mirror: preserves Chinese reading of every page, at the cost of doubling every specification edit and sustaining stale translations.</li><li>Remove the Chinese locale entirely: drops the localized orientation, guides, and plugin guide that Chinese users and plugin authors rely on.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/chinese-docs-entry-points-only.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const chineseDocsEntryPointsOnly = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  chineseDocsEntryPointsOnly as default
};

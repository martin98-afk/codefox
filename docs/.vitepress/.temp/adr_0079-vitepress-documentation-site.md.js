import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0079: Use VitePress for the bilingual documentation site","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0079-vitepress-documentation-site.md","filePath":"adr/0079-vitepress-documentation-site.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0079-vitepress-documentation-site.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0079-use-vitepress-for-the-bilingual-documentation-site" tabindex="-1">ADR 0079: Use VitePress for the bilingual documentation site <a class="header-anchor" href="#adr-0079-use-vitepress-for-the-bilingual-documentation-site" aria-label="Permalink to &quot;ADR 0079: Use VitePress for the bilingual documentation site&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-13</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p><code>docs/</code> holds specifications, ADRs, project notes, and plugin authoring material as plain Markdown. Review stays easy, but readers get no shared navigation, local search, responsive reading layout, or language entry point.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Make <code>docs/</code> a standalone VitePress project in the pnpm workspace, keeping the Markdown files as the source of truth and adding a responsive custom theme with local search, English and Simplified Chinese entry points, and curated navigation. English stays canonical; the Chinese site provides a translated orientation, a topic map, and a path-for-path companion for every specification, preserving code and protocol identifiers, linking back to the English source, and sharing the generated sidebar so coverage gaps are detectable. One centered layout serves landing, guide, specification, ADR, project, and plugin pages, with reading width bounded independently of the sidebar and outline rails.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Contributors preview and build docs with <code>pnpm docs:*</code>; VitePress becomes a development dependency of a new workspace package.</li><li>Documentation gets a static site shape without adding a server runtime.</li><li>A behavior-changing English specification edit updates its Chinese companion in the same change.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep plain Markdown only: rejected because it solves none of navigation, search, or bilingual entry.</li><li>Hosted docs platform: rejected because it adds an external publishing dependency and makes local preview less representative.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0079-vitepress-documentation-site.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0079VitepressDocumentationSite = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0079VitepressDocumentationSite as default
};

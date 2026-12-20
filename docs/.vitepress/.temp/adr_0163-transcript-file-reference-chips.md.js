import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0163: Transcript File References Render as Previewable Chips","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0163-transcript-file-reference-chips.md","filePath":"adr/0163-transcript-file-reference-chips.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0163-transcript-file-reference-chips.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0163-transcript-file-references-render-as-previewable-chips" tabindex="-1">ADR 0163: Transcript File References Render as Previewable Chips <a class="header-anchor" href="#adr-0163-transcript-file-references-render-as-previewable-chips" aria-label="Permalink to &quot;ADR 0163: Transcript File References Render as Previewable Chips&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-05</li><li>Related: D124, D209, D320, ADR 0024, ADR 0070, ADR 0019</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Composer references are compact leaf-name chips (ADR 0070) but serialize to canonical <code>@path</code> text on send, and the transcript painted those tokens as full paths that crowded the bubble while clicking one opened a viewer that cannot render HTML or open PDF and OS-handled types.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The transcript parses serialized <code>@path</code> tokens, quoted or unquoted, relative or absolute, and renders each as a chip with a file-family icon, ellipsized leaf name, and the canonical path in tooltip and accessible name, while HTTP(S) URLs stay inline links. A workspace <code>.html</code> / <code>.htm</code> chip opens the work-panel browser, any other allowed file opens through the read-only <code>pi-desktop/fs/open</code> channel, which accepts relative paths inside the workspace and absolute paths only under the workspace, <code>&lt;data_dir&gt;/scratch/</code>, or <code>&lt;data_dir&gt;/attachments/</code>.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Sent turns show the same file nodes as the composer, with in-app HTML preview and OS handling for other suffixes.</li><li>Main gains one allowlisted open channel confined to existing containment roots, with no host protocol or storage change.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Always open in the files tab: rejected, HTML needs a page preview and many suffixes need an OS handler.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0163-transcript-file-reference-chips.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0163TranscriptFileReferenceChips = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0163TranscriptFileReferenceChips as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0181: Main-owned picker capabilities","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0181-main-owned-picker-capabilities.md","filePath":"adr/0181-main-owned-picker-capabilities.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0181-main-owned-picker-capabilities.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0181-main-owned-picker-capabilities" tabindex="-1">ADR 0181: Main-owned picker capabilities <a class="header-anchor" href="#adr-0181-main-owned-picker-capabilities" aria-label="Permalink to &quot;ADR 0181: Main-owned picker capabilities&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-08</li><li>Related: ADR 0059, ADR 0172, D197, D334, D344</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Composer attachments are chosen in a native Electron file picker and copied into the session scratch directory after the renderer materializes a home draft. An earlier flow handed native absolute paths to the renderer and accepted them again through <code>composer/importFiles</code>, which turned the channel into an arbitrary regular-file copy primitive.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>composer/pickFiles</code> and <code>composer/pickPhotos</code> run the native dialog in Electron main, which stores the selected paths against a random token bound to the invoking <code>WebContents</code>; the token expires after 60 seconds and is consumed before the import starts. <code>composer/importFiles</code> therefore takes the token and a durable <code>sessionId</code> and never renderer-supplied paths, and a token cannot be replayed or used by another <code>WebContents</code>. The picker offers regular files only, and main still realpaths and stats every source, applies the size limits, and copies only into the session scratch directory.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A compromised or stale renderer cannot turn the import channel into an arbitrary absolute-path copy primitive.</li><li>Canceling the picker creates no draft session and writes no scratch files.</li><li>The renderer keeps only session-owned scratch references, and no misleading directory option is offered.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Return native paths and re-validate them at import — rejected: validation does not prove user selection.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0181-main-owned-picker-capabilities.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0181MainOwnedPickerCapabilities = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0181MainOwnedPickerCapabilities as default
};

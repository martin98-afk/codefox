import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Composer pasted directory references","description":"","frontmatter":{},"headers":[],"relativePath":"adr/composer-pasted-directory-references.md","filePath":"adr/composer-pasted-directory-references.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/composer-pasted-directory-references.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-composer-pasted-directory-references" tabindex="-1">ADR: Composer pasted directory references <a class="header-anchor" href="#adr-composer-pasted-directory-references" aria-label="Permalink to &quot;ADR: Composer pasted directory references&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-11-03</li><li>Related: ADR 0059, ADR 0070</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A directory has no regular-file bytes, and Chromium can omit its clipboard <code>File</code>, so copying its tree into scratch would build an expensive, stale snapshot. A pasted folder still has to reach the model without being snapshotted.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>On an explicit native-file paste, Electron main captures bounded clipboard file metadata itself, because it reads each platform&#39;s native format and accepts no renderer-supplied paths. Directories become typed draft references rendered as removable folder cards above the editable text, while mixed regular files register <a href="./composer-local-file-references">live file references</a> through the sender-bound one-shot selection. Directory references serialize as escaped <code>&lt;dir&gt;absolute/path&lt;/dir&gt;</code> markers plus one instruction to inspect the directory structure and read relevant files, so they never enter binary attachment transport, previews, or snapshots. They grant no new filesystem access, existing tool permissions apply, and removing a card removes its prompt hint.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Image and text paste and the existing directory-drop choice are unchanged.</li><li>Clipboard metadata is read only for a paste gesture and never enters clipboard history; drafts retain paths, not contents.</li><li>The JSON reference shape gains an additive directory kind; host protocol and schema versions are unchanged.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/composer-pasted-directory-references.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const composerPastedDirectoryReferences = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  composerPastedDirectoryReferences as default
};

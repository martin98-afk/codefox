import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0111: Reveal Files in the OS File Manager","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0111-reveal-files-in-file-manager.md","filePath":"adr/0111-reveal-files-in-file-manager.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0111-reveal-files-in-file-manager.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0111-reveal-files-in-the-os-file-manager" tabindex="-1">ADR 0111: Reveal Files in the OS File Manager <a class="header-anchor" href="#adr-0111-reveal-files-in-the-os-file-manager" aria-label="Permalink to &quot;ADR 0111: Reveal Files in the OS File Manager&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-22</li><li>Related: ADR 0105, ADR 0109, E2E-153</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The bundled <code>pi.files</code> viewer handed the selected file to the OS-associated application, a handoff that fails for some file types and platforms and does not match the intent of locating a file in the project.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Add <code>pi.fs.reveal(pathFromRoot)</code> with the panel bridge channel <code>fs.reveal</code>, gated by the existing <code>fs.read</code> permission plus the declared file-scope checks: root containment, symlink resolution, protected paths, deny-list, and manifest scope or consent. Only existing regular files are accepted, Electron Main calls <code>shell.showItemInFolder</code> after the gate, the viewer replaces its header action with <strong>Show in folder</strong>, and <code>fs.openDefault</code> stays an additive public API for the associated-application handoff. Reveals are audited with plugin id and root-relative path; no desktop IPC or host-core protocol version changes.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A file can be located without depending on a file association.</li><li>Credentials, protected app data, and files outside the workspace or the plugin&#39;s declared read scope cannot be revealed.</li><li>Third-party plugins get the same bounded operation.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0111-reveal-files-in-file-manager.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0111RevealFilesInFileManager = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0111RevealFilesInFileManager as default
};

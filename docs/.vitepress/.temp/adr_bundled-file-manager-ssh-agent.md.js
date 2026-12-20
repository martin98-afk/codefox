import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Bundled File Manager uses the desktop SSH agent","description":"","frontmatter":{},"headers":[],"relativePath":"adr/bundled-file-manager-ssh-agent.md","filePath":"adr/bundled-file-manager-ssh-agent.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/bundled-file-manager-ssh-agent.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-bundled-file-manager-uses-the-desktop-ssh-agent" tabindex="-1">ADR: Bundled File Manager uses the desktop SSH agent <a class="header-anchor" href="#adr-bundled-file-manager-uses-the-desktop-ssh-agent" aria-label="Permalink to &quot;ADR: Bundled File Manager uses the desktop SSH agent&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-12-02</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The packaged File Manager performs explicit Git sync through a fixed, noninteractive Git runner. The runner can use an existing SSH agent, but the desktop&#39;s minimal plugin environment previously dropped its socket address.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Electron main passes a nonempty <code>SSH_AUTH_SOCK</code> only to the File Manager utility process when its resolved directory is the File Manager under the packaged application&#39;s resources. The host checks the plugin ID and the resolved path so a replacement using the same ID or a path redirected outside the bundle does not gain agent access. The shared minimal environment, development plugins, and MCP subprocesses do not inherit this capability.</p><p>The agent owns the identities and performs authentication. File Manager keeps its existing fixed SSH command, strict host verification, and noninteractive authentication. It does not load SSH aliases or credential helpers.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/bundled-file-manager-ssh-agent.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const bundledFileManagerSshAgent = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  bundledFileManagerSshAgent as default
};

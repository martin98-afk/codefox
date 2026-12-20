import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0328: Open arbitrary local files in the embedded Browser","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0328-browser-arbitrary-local-files.md","filePath":"adr/0328-browser-arbitrary-local-files.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0328-browser-arbitrary-local-files.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0328-open-arbitrary-local-files-in-the-embedded-browser" tabindex="-1">ADR 0328: Open arbitrary local files in the embedded Browser <a class="header-anchor" href="#adr-0328-open-arbitrary-local-files-in-the-embedded-browser" aria-label="Permalink to &quot;ADR 0328: Open arbitrary local files in the embedded Browser&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-10-13</li><li>Related: <a href="./0170-work-panel-browser-as-bundled-plugin">ADR 0170</a> · <a href="./0028-session-scoped-work-panel-contexts">ADR 0028</a> · issue #1627</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The embedded Browser accepted only files below the active session workspace, which blocked opening a local HTML file by absolute path or <code>file:</code> URL and stopped local pages from following links to files elsewhere on the machine. <code>BrowserPreview</code> and the runtime sidecar also validate workspace-rooted paths, but those agent-facing tools must keep their scope.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The embedded Browser accepts an absolute path or <code>file:</code> URL for any existing regular local file, while relative address-bar paths stay rooted in the session workspace. A local-file page may navigate to other existing local files, whereas HTTP(S) pages keep the in-workspace file-link allowance. File URLs with a remote authority, missing paths, directories, and unsupported schemes remain blocked, and popups still open externally only for <code>http:</code>, <code>https:</code>, and <code>mailto:</code>. The public <code>pi.browser.navigate</code> API gets the same behavior under the high-risk <code>browser.cdp</code> permission, while <code>BrowserPreview</code> and the sidecar keep using <code>resolveLocalFile()</code> with workspace scope.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users can preview local HTML and its sibling files outside the project from the address bar.</li><li>A plugin granted <code>browser.cdp</code> can navigate and inspect a supplied local path, so local content stays high-risk even though the Browser remains a sandboxed <code>WebContentsView</code> with Node integration disabled.</li><li>A remote page still cannot escape the workspace by link, and no IPC schema, persisted state, or setting changes.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0328-browser-arbitrary-local-files.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0328BrowserArbitraryLocalFiles = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0328BrowserArbitraryLocalFiles as default
};

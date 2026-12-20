import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0025: Keep Application Menus out of Windows/Linux Windows","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0025-menu-free-windows-linux-chrome.md","filePath":"adr/0025-menu-free-windows-linux-chrome.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0025-menu-free-windows-linux-chrome.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0025-keep-application-menus-out-of-windows-linux-windows" tabindex="-1">ADR 0025: Keep Application Menus out of Windows/Linux Windows <a class="header-anchor" href="#adr-0025-keep-application-menus-out-of-windows-linux-windows" aria-label="Permalink to &quot;ADR 0025: Keep Application Menus out of Windows/Linux Windows&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-27</li><li>Related: D118, D129, ADR 0021</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0021 applied a macOS menu model to frameless chrome and gave Windows/Linux windows a renderer-owned File/Edit/View/Window/Help menubar. The menu surface now stays specific to the macOS system menu, while Windows/Linux still need window controls and access to common commands.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>macOS keeps the native Electron application menu and the hidden-inset traffic lights from ADR 0021. Windows/Linux keep the frameless titlebar and renderer-drawn minimize, maximize/restore, and close controls but render no menubar, and titlebar navigation reclaims that space. Common application, close-window, zoom, and fullscreen shortcuts work without a visible menu, while standard editing shortcuts stay native web content. The allowlisted menu-command and native-action IPC stays for the macOS menu, renderer readiness, and shortcut dispatch, adding no privileged surface.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Titlebar space goes to navigation; F10 / Shift+F10 are no longer consumed by renderer shell chrome.</li><li>Windows/Linux users reach commands through in-app controls, Settings -&gt; Info, the command palette, and shortcuts.</li><li>The removed menubar component, styling, focus model, and localized popovers need no maintenance.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Hide the menubar by default: an Alt/F10-revealed menu still reserves the concept in-window.</li><li>Remove all menu IPC: the macOS menu still dispatches allowlisted commands.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0025-menu-free-windows-linux-chrome.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0025MenuFreeWindowsLinuxChrome = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0025MenuFreeWindowsLinuxChrome as default
};

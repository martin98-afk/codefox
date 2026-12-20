import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0123: Use native taskbar minimize for Windows/Linux window controls","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0123-native-taskbar-minimize-controls.md","filePath":"adr/0123-native-taskbar-minimize-controls.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0123-native-taskbar-minimize-controls.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0123-use-native-taskbar-minimize-for-windows-linux-window-controls" tabindex="-1">ADR 0123: Use native taskbar minimize for Windows/Linux window controls <a class="header-anchor" href="#adr-0123-use-native-taskbar-minimize-for-windows-linux-window-controls" aria-label="Permalink to &quot;ADR 0123: Use native taskbar minimize for Windows/Linux window controls&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-25</li><li>Related: ADR 0078, ADR 0090, ADR 0117, D216, D230, D252, D256</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The frameless Windows/Linux window draws its own controls, and minimize called <code>window.hide()</code>, removing the window from the taskbar and behaving like close-to-tray, which already has its own persisted <code>tray</code>/<code>quit</code> choice.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The renderer <code>minimize</code> action and the native-menu minimize action call Electron&#39;s <code>BrowserWindow.minimize()</code> on Windows and Linux, and the main-window <code>minimize</code> event no longer converts that into <code>hide()</code>, so the taskbar entry survives and the same window restores. macOS keeps its tray-resident minimize, close behavior stays owned by ADR 0090, and the tray, close-behavior persistence, IPC action allowlists, host protocol, and background-process lifetime are unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Minimize goes to the taskbar, maximize toggles, and close follows the remembered tray/quit choice.</li><li>No second tray lifecycle and no new privileged bridge or protocol version.</li></ul><h2 id="alternatives-considered" tabindex="-1">Alternatives considered <a class="header-anchor" href="#alternatives-considered" aria-label="Permalink to &quot;Alternatives considered&quot;">​</a></h2><ul><li>Keep minimize as hide-to-tray: rejected; it makes minimize and close indistinguishable.</li><li>Remove the resident tray: rejected; close-to-tray still needs a restore surface.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0123-native-taskbar-minimize-controls.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0123NativeTaskbarMinimizeControls = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0123NativeTaskbarMinimizeControls as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0076: Capture the Windows-reserved plugin launcher chord in host-core","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0076-windows-reserved-global-shortcut-fallback.md","filePath":"adr/0076-windows-reserved-global-shortcut-fallback.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0076-windows-reserved-global-shortcut-fallback.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0076-capture-the-windows-reserved-plugin-launcher-chord-in-host-core" tabindex="-1">ADR 0076: Capture the Windows-reserved plugin launcher chord in host-core <a class="header-anchor" href="#adr-0076-capture-the-windows-reserved-plugin-launcher-chord-in-host-core" aria-label="Permalink to &quot;ADR 0076: Capture the Windows-reserved plugin launcher chord in host-core&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-12</li><li>Related: D211, ADR 0072, E2E-120</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Windows reserves <code>Alt+Space</code> for the active window&#39;s system menu, so Electron&#39;s <code>globalShortcut</code> may reject the launcher&#39;s default binding.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Host-core installs a narrow Windows <code>WH_KEYBOARD_LL</code> hook for the default <code>Alt+Space</code> binding, consumes the keydown, and emits <code>keyboard.shortcut</code> over the existing JSON-RPC notification transport; <code>keyboard.setGlobalShortcut</code> enables the hook only while that binding is effective on Windows, and other platforms and custom bindings keep Electron&#39;s global shortcut path. The hook reads no text, grants no capability, and leaves the focused-window fallback in place on failure.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The default chord works while another application is foregrounded.</li><li>One small host-side platform integration; no protocol or schema change.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0076-windows-reserved-global-shortcut-fallback.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0076WindowsReservedGlobalShortcutFallback = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0076WindowsReservedGlobalShortcutFallback as default
};

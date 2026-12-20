import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0148: Explicitly disable application keyboard shortcuts","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0148-explicitly-disable-keyboard-shortcuts.md","filePath":"adr/0148-explicitly-disable-keyboard-shortcuts.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0148-explicitly-disable-keyboard-shortcuts.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0148-explicitly-disable-application-keyboard-shortcuts" tabindex="-1">ADR 0148: Explicitly disable application keyboard shortcuts <a class="header-anchor" href="#adr-0148-explicitly-disable-application-keyboard-shortcuts" aria-label="Permalink to &quot;ADR 0148: Explicitly disable application keyboard shortcuts&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-03</li><li>Related: ADR 0072, ADR 0076, issue #31</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Deleting a shortcut override always restored the default, so users could not intentionally unbind an action, and a null-like value was silently resolved back to the default.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>AppSettings.keybindings</code> uses three states per shortcut: an absent property uses the platform default, a portable binding string overrides it, and an explicit JSON <code>null</code> means <code>Unbound</code> and disables dispatch, while invalid strings still fall back to the default. Settings exposes Disable separately from Restore default, shows a localized Unbound state, and keeps unbound actions out of conflict checks. An unbound <code>openPluginLauncher</code> unregisters the global accelerator, disables the host-core <code>Alt+Space</code> hook on Windows, and turns configurable macOS native-role items into role-less clickable items.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Any built-in shortcut can be disabled without losing Restore default or a new binding, and macOS menu clicks stay available while a shortcut is unbound.</li><li><code>resolveKeybinding</code> returns <code>string | null</code>, so every consumer must handle the no-binding state explicitly.</li><li>Existing settings keep their behavior; only newly persisted <code>null</code> values disable actions.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0148-explicitly-disable-keyboard-shortcuts.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0148ExplicitlyDisableKeyboardShortcuts = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0148ExplicitlyDisableKeyboardShortcuts as default
};

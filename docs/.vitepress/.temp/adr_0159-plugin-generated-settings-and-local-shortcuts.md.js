import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0159: Generated plugin settings and plugin-local shortcuts","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0159-plugin-generated-settings-and-local-shortcuts.md","filePath":"adr/0159-plugin-generated-settings-and-local-shortcuts.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0159-plugin-generated-settings-and-local-shortcuts.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0159-generated-plugin-settings-and-plugin-local-shortcuts" tabindex="-1">ADR 0159: Generated plugin settings and plugin-local shortcuts <a class="header-anchor" href="#adr-0159-generated-plugin-settings-and-plugin-local-shortcuts" aria-label="Permalink to &quot;ADR 0159: Generated plugin settings and plugin-local shortcuts&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-13</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Plugins could declare and read their own settings, but users had no standard way to edit them. The next known setting is a shortcut, and registering plugin shortcuts globally would widen the collision and lifecycle surface before the settings contract is stable.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>contributes.settings</code> is the single source for the generated settings UI, supporting <code>string</code>, <code>number</code>, <code>boolean</code>, <code>select</code>, <code>json</code>, and <code>shortcut</code>. A shortcut setting names a plugin command and is fixed to <code>scope: &quot;plugin&quot;</code>, editable on the installed plugin page, and active only while the PI-Desktop window is focused; the host re-checks plugin activation scope before running the command. Values are validated and stored in the plugin-private settings file, announced to the plugin as <code>plugin:settingsChanged</code>. Secret settings stay rejected until a secure storage contract exists.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Plugin authors ship a settings surface without a custom page.</li><li>The application shortcut map stays authoritative.</li><li>Global plugin shortcuts need a separate decision.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0159-plugin-generated-settings-and-local-shortcuts.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0159PluginGeneratedSettingsAndLocalShortcuts = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0159PluginGeneratedSettingsAndLocalShortcuts as default
};

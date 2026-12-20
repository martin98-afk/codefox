import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0319: Inline External Imports in Owning Settings Destinations","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0319-settings-inline-imports.md","filePath":"adr/0319-settings-inline-imports.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0319-settings-inline-imports.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0319-inline-external-imports-in-owning-settings-destinations" tabindex="-1">ADR 0319: Inline External Imports in Owning Settings Destinations <a class="header-anchor" href="#adr-0319-inline-external-imports-in-owning-settings-destinations" aria-label="Permalink to &quot;ADR 0319: Inline External Imports in Owning Settings Destinations&quot;">​</a></h1><h2 id="status" tabindex="-1">Status <a class="header-anchor" href="#status" aria-label="Permalink to &quot;Status&quot;">​</a></h2><p>Accepted</p><p><strong>Date:</strong> 2026-10-04 <strong>Decision:</strong> D645</p><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Settings had one Import destination combining four independent workflows — session, model configuration, external skill, and external MCP import — although the capability destinations already own the records those imports create.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Remove the standalone Settings Import destination and move the external model, skill, and MCP scan panels into their owning Settings pages, each staying explicit and using the selected global or project filter. The Settings session-import UI is removed while plugin session import, host RPC, IPC, and persistence stay unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The Settings rail and search no longer expose an Import destination.</li><li>Each capability exposes its importer from its owning page.</li><li>No host protocol, plugin API, permission, or migration is required.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0319-settings-inline-imports.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0319SettingsInlineImports = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0319SettingsInlineImports as default
};

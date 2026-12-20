import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0008: Plugin runtime targets isolation in a separate process","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0008-plugin-runtime-isolation-target.md","filePath":"adr/0008-plugin-runtime-isolation-target.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0008-plugin-runtime-isolation-target.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0008-plugin-runtime-targets-isolation-in-a-separate-process" tabindex="-1">ADR 0008: Plugin runtime targets isolation in a separate process <a class="header-anchor" href="#adr-0008-plugin-runtime-targets-isolation-in-a-separate-process" aria-label="Permalink to &quot;ADR 0008: Plugin runtime targets isolation in a separate process&quot;">​</a></h1><ul><li>Status: Accepted (Implemented 2026-07-29)</li><li>Date: 2026-07-25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Plugin code is untrusted. Running it inside the host process would let a plugin crash or intrude on the host and hand it direct access to host objects and environment.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Each plugin main runs in a separate process (UtilityProcess / child process) and reaches the Host API only over RPC: every <code>pi.*</code> call passes the host API allowlist and the permission gateway before it reaches a host service. Plugins receive a minimal environment, contribution points register by descriptor with the callable half staying in the plugin process, and a dying plugin is contained — pending calls reject with <code>PLUGIN_CRASHED</code>, contributions are deregistered, and the renderer learns about it through <code>pluginChanged</code>.</p><p>Capability sandboxing (D009), resource limits, and load-time review of declared manifest permissions remain future work.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Plugins gain crash isolation and a narrower reachable surface, at higher implementation and debugging cost.</li><li>A plugin must go through the RPC API; it holds no host object and no host process environment.</li><li>Raw Node access inside the plugin process stays outside permission gating until D009 lands.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Run plugin code in the host process: rejected because one plugin failure would take the host down with it.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0008-plugin-runtime-isolation-target.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0008PluginRuntimeIsolationTarget = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0008PluginRuntimeIsolationTarget as default
};

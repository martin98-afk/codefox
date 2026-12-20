import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0097: Place global defaults under the AI settings destination","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0097-place-global-defaults-under-ai-settings.md","filePath":"adr/0097-place-global-defaults-under-ai-settings.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0097-place-global-defaults-under-ai-settings.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0097-place-global-defaults-under-the-ai-settings-destination" tabindex="-1">ADR 0097: Place global defaults under the AI settings destination <a class="header-anchor" href="#adr-0097-place-global-defaults-under-the-ai-settings-destination" aria-label="Permalink to &quot;ADR 0097: Place global defaults under the AI settings destination&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-18</li><li>Related: D166, D238, D239, ADR 0096</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The flat Settings directory removed redundant navigation levels, but the Basics page still owned a Defaults card holding the default operating mode, command shell, and Enter-to-send preference: agent behavior controls sitting beside appearance controls.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Keep the eight-destination Settings directory. Basics owns Appearance and platform-supported close behavior; the <strong>全局 AI / AI</strong> destination owns Permissions and the Defaults card with default operating mode (Agent / Plan / Goal), command shell selection with its host-backed fallback status, and Enter-to-send. Model configuration keeps the default provider/model selector because it is coupled to provider readiness and model identity. Only renderer content and Settings search ownership move; persisted settings, host APIs, runtime semantics, and deep links do not change.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Basics has a focused visual and application-preference scope.</li><li>Settings search routes mode, command shell, and Enter-to-send queries to AI.</li><li>Persisted settings and runtime behavior are unchanged.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep Defaults in Basics: rejected, it mixes appearance with agent behavior.</li><li>Add a Behavior destination: rejected, it expands the directory for three controls that already have an owner.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0097-place-global-defaults-under-ai-settings.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0097PlaceGlobalDefaultsUnderAiSettings = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0097PlaceGlobalDefaultsUnderAiSettings as default
};

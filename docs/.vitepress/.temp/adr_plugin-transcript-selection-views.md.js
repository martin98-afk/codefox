import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Docked views can accept transcript selections","description":"","frontmatter":{},"headers":[],"relativePath":"adr/plugin-transcript-selection-views.md","filePath":"adr/plugin-transcript-selection-views.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/plugin-transcript-selection-views.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-docked-views-can-accept-transcript-selections" tabindex="-1">ADR: Docked views can accept transcript selections <a class="header-anchor" href="#adr-docked-views-can-accept-transcript-selections" aria-label="Permalink to &quot;ADR: Docked views can accept transcript selections&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-11-19</li><li>Related: ADR 0104, ADR 0268, GitHub #2395</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A plugin can open its own docked view, but it has no menu item for an excerpt selected in the transcript. The user should be able to choose where one excerpt goes from the message menu.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>A contributed docked view can opt into the transcript selection menu with <code>acceptsTranscriptSelection</code>. The host draws the view&#39;s localized title and existing icon token. A user click opens that view and delivers the excerpt and active session ID in a one-way <code>view:selection</code> event. The host keeps pending excerpts in memory until the target view finishes loading.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>This extends the work-panel view contract. It leaves the retired native quote and side-chat actions out of the host. An opt-in requires the existing <code>ui.view</code> grant and project activation. It does not give a plugin a selection reader, inject executable UI, expose the full message, or grant session or Composer write access.</p><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><p>Putting the excerpt in the view&#39;s existing location would expose text in its URL and replay it on reload. A renderer extension would require a broader permission for a host-rendered menu item.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/plugin-transcript-selection-views.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const pluginTranscriptSelectionViews = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  pluginTranscriptSelectionViews as default
};

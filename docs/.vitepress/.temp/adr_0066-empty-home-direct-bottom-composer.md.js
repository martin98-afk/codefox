import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0066: Empty home direct bottom composer","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0066-empty-home-direct-bottom-composer.md","filePath":"adr/0066-empty-home-direct-bottom-composer.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0066-empty-home-direct-bottom-composer.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0066-empty-home-direct-bottom-composer" tabindex="-1">ADR 0066: Empty home direct bottom composer <a class="header-anchor" href="#adr-0066-empty-home-direct-bottom-composer" aria-label="Permalink to &quot;ADR 0066: Empty home direct bottom composer&quot;">​</a></h1><ul><li>Status: Accepted for implementation</li><li>Date: 2026-08-07</li><li>Amends: D111</li><li>Amended by: ADR 0067 (starter-grid presentation only; superseded by D206)</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The empty chat home placed contextual quick actions between the hero and the composer, adding a decision before the first task and letting optional onboarding content push the primary task-entry surface away from the bottom of the chat area.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Remove the empty-home quick-action row and its project-opening buttons, along with the developer starter grid from ADR 0067 (D206). The hero and the optional onboarding checklist stay inside <code>.home-scroll</code>, the only vertical overflow surface, and the composer renders in a sibling <code>.home-composer-wrap</code> that is flex-fixed at the bottom of <code>home-main-content</code> with the existing content width and bottom spacing. Checklist inline actions and dismissal behave as before; short windows scroll the checklist but never let the composer cover it.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Empty home has one direct task-entry path with a quieter guidance surface.</li><li>The composer stays at the bottom in both empty-home and transcript states.</li><li>Onboarding stays reachable without an overlay or a second scroll surface.</li></ul><h2 id="alternatives-considered" tabindex="-1">Alternatives considered <a class="header-anchor" href="#alternatives-considered" aria-label="Permalink to &quot;Alternatives considered&quot;">​</a></h2><ul><li>Keep the quick-action row and only move the composer: rejected; the row keeps the extra decision layer.</li><li>Position the composer absolutely over the scroller: rejected; the overlay covers checklist rows unless every block tracks the composer height.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0066-empty-home-direct-bottom-composer.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0066EmptyHomeDirectBottomComposer = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0066EmptyHomeDirectBottomComposer as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0103: Compact context usage summary","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0103-compact-context-usage-summary.md","filePath":"adr/0103-compact-context-usage-summary.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0103-compact-context-usage-summary.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0103-compact-context-usage-summary" tabindex="-1">ADR 0103: Compact context usage summary <a class="header-anchor" href="#adr-0103-compact-context-usage-summary" aria-label="Permalink to &quot;ADR 0103: Compact context usage summary&quot;">​</a></h1><ul><li>Status: Accepted (amended by D347 / ADR 0184 and D355 / ADR 0193)</li><li>Date: 2026-08-18</li><li>Amends: D103, D184, ADR 0047</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The context usage inspector held useful token data, but its default panel became a dense diagnostic report of stacked KPI cards, source badges, provider rows, explanatory copy, and one row per tool, so a quick capacity check competed with the conversation.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Keep the existing trigger, dismissal behavior, and accessible dialog semantics, and keep the core summary: remaining tokens and percentage, used and window counts, turn total, completed-turn generation speed, exact provider usage, and aggregate tool types, calls, and tokens. D355 scopes occupancy, turn total, and provider values to the last model request, while speed and tools stay the visual turn. Turn and speed render as unboxed inline stats, provider and tool usage as two compact summary rows, and the <code>~</code> marker keeps signalling an estimated tool total. Per-tool rows, share bars, source badges, the estimate paragraph, and the used-capacity meter leave the default panel even though aggregation and persistence are unchanged: this is renderer-only presentation work.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A routine context check fits a short, scannable panel.</li><li>Exact provider data and aggregate tool cost stay visible; per-tool attribution is no longer a default surface.</li><li>No host protocol, storage schema, accounting, or model metadata contract changes, and E2E and component specifications follow the compact summary.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep every row and shrink the type: rejected because the density problem and poor scannability remain.</li><li>Remove tool usage entirely: rejected because the aggregate row keeps that signal cheaply.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0103-compact-context-usage-summary.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0103CompactContextUsageSummary = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0103CompactContextUsageSummary as default
};

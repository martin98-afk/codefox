import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0067: ChatGPT-inspired empty-home starter guidance","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0067-chatgpt-inspired-empty-home-starters.md","filePath":"adr/0067-chatgpt-inspired-empty-home-starters.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0067-chatgpt-inspired-empty-home-starters.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0067-chatgpt-inspired-empty-home-starter-guidance" tabindex="-1">ADR 0067: ChatGPT-inspired empty-home starter guidance <a class="header-anchor" href="#adr-0067-chatgpt-inspired-empty-home-starter-guidance" aria-label="Permalink to &quot;ADR 0067: ChatGPT-inspired empty-home starter guidance&quot;">​</a></h1><ul><li>Status: Superseded by D206</li><li>Date: 2026-08-07</li><li>Related: ADR 0066, D204, D205, D206</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The direct bottom composer introduced by D204 fixed the empty-home layout but left the conversation surface sparse, so new users had to invent a prompt.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Add a four-card starter grid between the hero and the onboarding checklist, whose cards stay compact, monochrome, localized, and developer-specific, and whose activation only prefills and focuses the composer.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Superseded by D206, which removed the grid after review and restored the hero, the optional checklist, and the direct composer. The cards were renderer-local presentation and copy, with no IPC, storage, or protocol change.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0067-chatgpt-inspired-empty-home-starters.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0067ChatgptInspiredEmptyHomeStarters = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0067ChatgptInspiredEmptyHomeStarters as default
};

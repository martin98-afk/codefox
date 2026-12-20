import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0152: Eight-frame empty-home mascot GIF","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0152-eight-frame-empty-home-mascot-gif.md","filePath":"adr/0152-eight-frame-empty-home-mascot-gif.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0152-eight-frame-empty-home-mascot-gif.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0152-eight-frame-empty-home-mascot-gif" tabindex="-1">ADR 0152: Eight-frame empty-home mascot GIF <a class="header-anchor" href="#adr-0152-eight-frame-empty-home-mascot-gif" aria-label="Permalink to &quot;ADR 0152: Eight-frame empty-home mascot GIF&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-04</li><li>Related: D293, D294</li><li>Supersedes: ADR 0150</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0150 made the empty-home hero a quiet inline SVG mark. The intended mark is now an eight-frame waving mascot with separate light and dark artwork on a transparent background, which does not match the SVG orbit cycle and would read badly as one recolored raster under a theme change.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Replace the inline SVG with processed eight-frame GIFs in the existing 100px empty-home slot. <code>HomeMascotLogo</code> is decorative (<code>aria-hidden=&quot;true&quot;</code>) and renders four images, of which CSS shows one: the light and dark GIF loops, or their matching first-frame stills under <code>prefers-reduced-motion: reduce</code>, while the window is unfocused, or while the document is hidden. The active pair follows <code>document.documentElement[data-theme]</code>, with anything other than <code>light</code> using the dark artwork like <code>BrandLogo</code>. Playback is native to the GIF, with no random selection, JavaScript timer, or hover-dependent cadence.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Branding uses the supplied mascot action set instead of code-native artwork.</li><li>The layout slot, decorative role, and reduced-motion freeze remain.</li><li>Each theme keeps dedicated artwork rather than recoloring one asset.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Drive the frames from JavaScript: rejected because GIF plus CSS already covers playback and reduced motion without extra timer state.</li><li>Use one GIF for both themes: rejected because the supplied artwork would clash with the opposite surface.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0152-eight-frame-empty-home-mascot-gif.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0152EightFrameEmptyHomeMascotGif = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0152EightFrameEmptyHomeMascotGif as default
};

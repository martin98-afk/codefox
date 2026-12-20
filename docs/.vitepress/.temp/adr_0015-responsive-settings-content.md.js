import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0015: Make settings content responsive to window width","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0015-responsive-settings-content.md","filePath":"adr/0015-responsive-settings-content.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0015-responsive-settings-content.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0015-make-settings-content-responsive-to-window-width" tabindex="-1">ADR 0015: Make settings content responsive to window width <a class="header-anchor" href="#adr-0015-make-settings-content-responsive-to-window-width" aria-label="Permalink to &quot;ADR 0015: Make settings content responsive to window width&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-26</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>D070 fixed the settings content band at 720px from a Codex capture and D090 kept that metric while simplifying the directory. The fixed cap wastes space on wider windows, although the settings shell and right pane already resize natively.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The settings content inner container fills 100% of the width left in the right pane after the fixed navigation rail and pane gutters. CSS flex layout owns the resizing; the renderer adds no window listeners, viewport math, or JavaScript layout state.</p><p>This supersedes only D070&#39;s 720px cap and the part of D090 that retained it (D092); every other D070 and D090 navigation, chrome, spacing, card, theme, and interaction decision stands.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Cards follow the native window immediately, so wide windows reserve no empty area beside the content.</li><li>The minimum supported window width still fits the rail and gutters without horizontal scrolling.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep the 720px maximum: it ignores the available width.</li><li>Measure in React: flex layout already exposes the pane width while listeners add state to synchronize.</li><li>Use a viewport-width formula: it duplicates CSS layout knowledge and drifts into overflow.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0015-responsive-settings-content.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0015ResponsiveSettingsContent = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0015ResponsiveSettingsContent as default
};

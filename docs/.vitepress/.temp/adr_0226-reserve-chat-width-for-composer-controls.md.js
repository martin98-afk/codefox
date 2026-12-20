import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0226: Reserve Chat Width for Composer Controls","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0226-reserve-chat-width-for-composer-controls.md","filePath":"adr/0226-reserve-chat-width-for-composer-controls.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0226-reserve-chat-width-for-composer-controls.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0226-reserve-chat-width-for-composer-controls" tabindex="-1">ADR 0226: Reserve Chat Width for Composer Controls <a class="header-anchor" href="#adr-0226-reserve-chat-width-for-composer-controls" aria-label="Permalink to &quot;ADR 0226: Reserve Chat Width for Composer Controls&quot;">​</a></h1><ul><li>Status: Accepted (amends ADR 0151)</li><li>Date: 2026-09-11</li><li>Related: E2E-168, ADR 0151</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The sidebar and the in-flow work panel both take flex space from MainChat, so a narrow chat column squeezes the floating composer toolbar&#39;s localized chips or wraps its control groups, and a side dock overlapping an input surface is not an acceptable fallback.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>MainPane and its chat surface reserve a fixed minimum width on the chat flex item, so sidebar and work-panel resize gestures cannot consume or paint over the space the composer needs. The toolbar stays single-row with <code>flex-wrap: nowrap</code> and non-shrinking control groups, mode and permission labels stay single-line with chip-local ellipsis, and the work panel remains an in-flow renderer-owned column requesting no positive native window reservation.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Sidebar and work-panel resizing preserve a readable control row.</li><li>At a constrained client width the shell may need more horizontal space than the native minimum, because the reservation outranks flex compression and overlap.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0226-reserve-chat-width-for-composer-controls.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0226ReserveChatWidthForComposerControls = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0226ReserveChatWidthForComposerControls as default
};

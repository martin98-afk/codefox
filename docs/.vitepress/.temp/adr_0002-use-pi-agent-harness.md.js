import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0002: Use the pi Agent Harness as the kernel","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0002-use-pi-agent-harness.md","filePath":"adr/0002-use-pi-agent-harness.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0002-use-pi-agent-harness.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0002-use-the-pi-agent-harness-as-the-kernel" tabindex="-1">ADR 0002: Use the pi Agent Harness as the kernel <a class="header-anchor" href="#adr-0002-use-the-pi-agent-harness-as-the-kernel" aria-label="Permalink to &quot;ADR 0002: Use the pi Agent Harness as the kernel&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The product needs an extensible multi-model agent loop, not an in-house implementation of tool calling, streaming events, and provider adapters.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Use <code>@earendil-works/pi-ai</code> and <code>@earendil-works/pi-agent-core</code> as the kernel, with <code>@earendil-works/pi-coding-agent</code> and <code>@earendil-works/pi-storage-sqlite-node</code> optional later.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Capability gains arrive with pi, and the desktop layer adapts to its event model and Node version floor.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Own agent loop or another coding agent as kernel: rejected; both contradict building on pi.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0002-use-pi-agent-harness.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0002UsePiAgentHarness = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0002UsePiAgentHarness as default
};

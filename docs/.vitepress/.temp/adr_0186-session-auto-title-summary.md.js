import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0186: Summarize First-Turn Session Titles with a Main-Owned One-Shot","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0186-session-auto-title-summary.md","filePath":"adr/0186-session-auto-title-summary.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0186-session-auto-title-summary.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0186-summarize-first-turn-session-titles-with-a-main-owned-one-shot" tabindex="-1">ADR 0186: Summarize First-Turn Session Titles with a Main-Owned One-Shot <a class="header-anchor" href="#adr-0186-summarize-first-turn-session-titles-with-a-main-owned-one-shot" aria-label="Permalink to &quot;ADR 0186: Summarize First-Turn Session Titles with a Main-Owned One-Shot&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0323</li><li>Date: 2026-09-08</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A first prompt needs an immediate sidebar label, but a raw truncated prompt is noisy and can obscure the task topic. A summary had to use the session&#39;s own provider and model without moving model execution into the renderer.</p><h2 id="decision-historical" tabindex="-1">Decision (historical) <a class="header-anchor" href="#decision-historical" aria-label="Permalink to &quot;Decision (historical)&quot;">​</a></h2><p>After <code>agent_end</code>, the renderer called the allowlisted <code>session/summarizeTitle</code> IPC; Electron validated the session and prompt, resolved the effective provider/model, and ran <code>summarizeSessionTitle</code> with thinking disabled, leaving the deterministic first-prompt fallback in place on an empty or failed completion and persisting a valid result through <code>session.rename</code>. Renderer-local metadata persisted <code>manualTitle</code>, so a manual or fallback-owned title was never overwritten.</p><h2 id="superseded" tabindex="-1">Superseded <a class="header-anchor" href="#superseded" aria-label="Permalink to &quot;Superseded&quot;">​</a></h2><p>ADR 0323 replaced this main-owned one-shot title summary. D654 later restored the first-prompt fallback as a host-owned write; only the one-shot completion stays removed.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0186-session-auto-title-summary.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0186SessionAutoTitleSummary = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0186SessionAutoTitleSummary as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0121: Keep Composer prompt enhancement one-shot and main-owned","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0121-one-shot-composer-prompt-enhancement.md","filePath":"adr/0121-one-shot-composer-prompt-enhancement.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0121-one-shot-composer-prompt-enhancement.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0121-keep-composer-prompt-enhancement-one-shot-and-main-owned" tabindex="-1">ADR 0121: Keep Composer prompt enhancement one-shot and main-owned <a class="header-anchor" href="#adr-0121-keep-composer-prompt-enhancement-one-shot-and-main-owned" aria-label="Permalink to &quot;ADR 0121: Keep Composer prompt enhancement one-shot and main-owned&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0324</li><li>Date: 2026-08-24</li><li>Related: Issue #14, Issue #562</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The Composer needed to improve a draft without sending a message, changing the transcript, or exposing provider credentials to the renderer.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Enhancement was an allowlisted renderer-to-Main IPC operation that sent the draft with a provider/model/thinking snapshot, and Main resolved credentials and asked agent-runtime for one completion with no session history, tools, or transcript side effect, using an overridable user template and a built-in system prompt.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Superseded by ADR 0324, which moved the feature to an optional standalone plugin, so the typed IPC contract and its shared default templates no longer exist. Main stayed the only owner of API keys and vendor OAuth resolution.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0121-one-shot-composer-prompt-enhancement.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0121OneShotComposerPromptEnhancement = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0121OneShotComposerPromptEnhancement as default
};

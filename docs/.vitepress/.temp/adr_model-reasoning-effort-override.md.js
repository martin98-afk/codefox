import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Model reasoning effort override","description":"","frontmatter":{},"headers":[],"relativePath":"adr/model-reasoning-effort-override.md","filePath":"adr/model-reasoning-effort-override.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/model-reasoning-effort-override.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-model-reasoning-effort-override" tabindex="-1">ADR: Model reasoning effort override <a class="header-anchor" href="#adr-model-reasoning-effort-override" aria-label="Permalink to &quot;ADR: Model reasoning effort override&quot;">​</a></h1><ul><li>Status: Proposed</li><li>Date: 2026-10-23</li><li>Related: issue #1821, issue #1701</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>DeepSeek-family Chat Completions compatibility disables <code>reasoning_effort</code> for endpoints that reject the field, but model-name detection also matches custom relays that support it, so choosing High can silently omit the parameter while changing the automatic default would regress the endpoints issue #1701 protects.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Add optional <code>supportsReasoningEffort: boolean | null</code> to the persisted model binding: missing or null keeps automatic compatibility, true and false explicitly allow or disallow the parameter. Provenance stays separate from catalog compatibility and applies last, only when building a Chat Completions model, and the setting neither turns reasoning on nor overrides the selected thinking level. The per-model settings offer Auto, Send, and Do not send; host normalization and configuration synchronization preserve the value, and other APIs ignore it.</p><h2 id="update-2026-10-23" tabindex="-1">Update (2026-10-23) <a class="header-anchor" href="#update-2026-10-23" aria-label="Permalink to &quot;Update (2026-10-23)&quot;">​</a></h2><p>Official <code>deepseek.com</code> endpoints now leave <code>supportsReasoningEffort</code> to pi-ai detection, so the selected level reaches the wire by default (D672, #1821). The explicit override is unchanged and still wins in both directions.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Legacy JSON needs no migration, and clearing a choice restores automatic compatibility.</li><li>A user enabling Send must pick a gateway that accepts the parameter, and provider errors stay visible; no retry or silent fallback is added.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/model-reasoning-effort-override.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const modelReasoningEffortOverride = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  modelReasoningEffortOverride as default
};

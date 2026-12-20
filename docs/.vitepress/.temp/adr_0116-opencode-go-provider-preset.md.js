import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0116: Add OpenCode Go as a Fixed Provider Preset","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0116-opencode-go-provider-preset.md","filePath":"adr/0116-opencode-go-provider-preset.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0116-opencode-go-provider-preset.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0116-add-opencode-go-as-a-fixed-provider-preset" tabindex="-1">ADR 0116: Add OpenCode Go as a Fixed Provider Preset <a class="header-anchor" href="#adr-0116-add-opencode-go-as-a-fixed-provider-preset" aria-label="Permalink to &quot;ADR 0116: Add OpenCode Go as a Fixed Provider Preset&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-24</li><li>Updates ADR 0012 and ADR 0020</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>OpenCode Go exposes an OpenAI-compatible Chat Completions API whose endpoint is service-owned, so users should not copy it from separate documentation as they would for a generic gateway, while the provider studio must keep supporting arbitrary OpenAI-compatible services.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Add <code>opencode_go</code> as a persisted API-style value selectable in the custom provider dialog, applying immutable connection defaults (<code>OpenCode Go</code> at <code>https://opencode.ai/zen/go/v1</code>). The renderer shows name and endpoint read-only, accepts the API key as the only editable connection field, keeps the normal discovered-model selector, and save-time normalization enforces the fixed values. The runtime maps <code>opencode_go</code> to pi-ai&#39;s OpenAI Chat Completions adapter unless a model catalog entry pins another wire API, discovers models from <code>/models</code> with a Bearer key, and leaves secrets in the existing Rust host secret store. Agent-runtime injects the <code>x-opencode-session</code> routing header plus <code>x-opencode-client</code> and a PI-Desktop <code>User-Agent</code> on session, subagent, prompt-enhancement, and plugin one-shot streams, detecting the service by <code>apiStyle: opencode_go</code>, <code>opencode</code> / <code>opencode-go</code> vendor ids, or an <code>opencode.ai</code> base URL.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The service is recognizable in the provider row and durable configuration.</li><li>The preset cannot be pointed at another endpoint while generic OpenAI-compatible configuration stays a separate API style.</li><li>Requests carry a stable session routing header without a pi-ai change.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0116-opencode-go-provider-preset.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0116OpencodeGoProviderPreset = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0116OpencodeGoProviderPreset as default
};

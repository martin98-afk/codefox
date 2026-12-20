import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0176: Per-provider User-Agent override","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0176-per-provider-user-agent.md","filePath":"adr/0176-per-provider-user-agent.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0176-per-provider-user-agent.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0176-per-provider-user-agent-override" tabindex="-1">ADR 0176: Per-provider User-Agent override <a class="header-anchor" href="#adr-0176-per-provider-user-agent-override" aria-label="Permalink to &quot;ADR 0176: Per-provider User-Agent override&quot;">​</a></h1><ul><li>Status: Accepted; the <code>config_json.userAgent</code> store is superseded by ADR 0178</li><li>Date: 2026-09-07</li><li>Related: ADR 0095, ADR 0156, ADR 0178</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Some gateways and vendor subscriptions inspect <code>User-Agent</code>, but each adapter stamps its own, no per-row override existed, and the provider schema listed a <code>headers</code> map that was never implemented.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Each provider row — API-key AI service and OAuth vendor account — may store an optional <code>userAgent</code> in <code>config_json.userAgent</code>, where empty or omitted keeps the adapter default and a non-empty trimmed value is sent as <code>User-Agent</code> on that row&#39;s outbound HTTP: session turns, subagents, prompt enhancement, plugin one-shots, <code>/models</code> discovery, connection tests, and OAuth token refresh. A fetch wrapper is the last writer so no SDK overwrites it, <code>&quot;&quot;</code> clears the value, CR/LF are rejected, and <code>AgentRuntime.matches()</code> includes the field so an edit rebuilds the warm runtime. It is not a secret and needs no SQLite or protocol change; overriding Anthropic OAuth&#39;s <code>claude-cli/…</code> value can make Claude Pro/Max reject the request, which is the user&#39;s choice.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users can present as another client per service or account without a global User-Agent or a custom-header editor.</li><li>OAuth login traffic uses the row value only once saved.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0176-per-provider-user-agent.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0176PerProviderUserAgent = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0176PerProviderUserAgent as default
};

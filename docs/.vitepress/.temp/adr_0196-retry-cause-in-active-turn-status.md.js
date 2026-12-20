import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0196: Show provider retry causes in the active-turn status","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0196-retry-cause-in-active-turn-status.md","filePath":"adr/0196-retry-cause-in-active-turn-status.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0196-retry-cause-in-active-turn-status.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0196-show-provider-retry-causes-in-the-active-turn-status" tabindex="-1">ADR 0196: Show provider retry causes in the active-turn status <a class="header-anchor" href="#adr-0196-show-provider-retry-causes-in-the-active-turn-status" aria-label="Permalink to &quot;ADR 0196: Show provider retry causes in the active-turn status&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-08</li><li>Related: ADR 0175, D358, US-UI-60d</li><li>Note: first filed as ADR 0186, then ADR 0195.</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The live <code>retrying</code> status row says a provider request is being retried but not why, even though the classified cause already becomes a structured assistant error once the retry budget is exhausted. Users should be able to inspect the cause during backoff without a duplicate transcript error.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The shared <code>AgentActivity.retrying</code> payload gains optional bounded error details: the stable error code, the already-redacted and length-limited provider message, and the HTTP status when known, supplied for request-setup and mid-stream retries. The renderer keeps the compact retry row at rest and reveals an error-styled tooltip from a keyboard-focusable trigger that reuses the assistant error card&#39;s hierarchy, closing when the activity phase clears.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users can identify rate limits, timeouts, network failures, and provider errors while waiting, with retry behavior unchanged.</li><li>Only diagnostics the runtime already classified and redacted cross the protocol boundary.</li><li>Older status payloads without <code>error</code> still render the ordinary retry label.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Use only a native <code>title</code>: rejected; it cannot match the error presentation or give consistent keyboard access.</li><li>Add an assistant error row for every retry: rejected; a successful same-turn retry would look like a failed turn.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0196-retry-cause-in-active-turn-status.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0196RetryCauseInActiveTurnStatus = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0196RetryCauseInActiveTurnStatus as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Paged session context restoration","description":"","frontmatter":{},"headers":[],"relativePath":"adr/bounded-session-context-restoration.md","filePath":"adr/bounded-session-context-restoration.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/bounded-session-context-restoration.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-paged-session-context-restoration" tabindex="-1">ADR: Paged session context restoration <a class="header-anchor" href="#adr-paged-session-context-restoration" aria-label="Permalink to &quot;ADR: Paged session context restoration&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-11-26</li><li>Amends: ADR 0030 (context checkpoint restoration), ADR 0049 (retained-tail recovery)</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Display paging already bounded the conversation view while cold Agent launch reconstructed every historical body. A single response could exceed the JavaScript string limit and poison the shared Host stdout reader. Existing full-history and archive callers depend on complete projections.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Keep complete transcripts under Rust ownership. Restore the active checkpoint, its boundary carrier, and the subsequent model context through lossless pages from one transcript generation. Archived Task history loads on demand. The Host response reader detects the native JavaScript string ceiling, correlates errors by request ID, and resumes at the next LF boundary. Read-only consumers can retry over-ceiling pages with a smaller window. Preserve normal provider context limits, checkpoint compaction, and the existing Host stdin guard.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Cold restore body reads depend on active context rather than the size of the compacted prefix. First-time indexing and explicit full-history reads retain their proportional cost. Individual rows that exceed the engine&#39;s maximum string size report a scoped error. The change keeps the persisted schema and existing session and plugin data ownership.</p><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><p>Hard history byte or row limits reject or omit previously valid content. Reading all historical bodies eagerly defeats checkpoint-based restoration. Raising a fixed frame cap leaves the JavaScript string failure present.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/bounded-session-context-restoration.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const boundedSessionContextRestoration = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  boundedSessionContextRestoration as default
};

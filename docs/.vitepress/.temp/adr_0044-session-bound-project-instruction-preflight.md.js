import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0044: Session-bound project instruction preflight","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0044-session-bound-project-instruction-preflight.md","filePath":"adr/0044-session-bound-project-instruction-preflight.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0044-session-bound-project-instruction-preflight.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0044-session-bound-project-instruction-preflight" tabindex="-1">ADR 0044: Session-bound project instruction preflight <a class="header-anchor" href="#adr-0044-session-bound-project-instruction-preflight" aria-label="Permalink to &quot;ADR 0044: Session-bound project instruction preflight&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-02</li><li>Related: <a href="./0037-project-instruction-chain">ADR 0037</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Path-scoped instruction loading ran before every file tool. Its resolver lived in Electron main but first called host-core <code>session.get</code> to rediscover the project root, so a slow or congested host delayed an otherwise local file operation inside the generic host round-trip measurement.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Electron main derives the project root from the host-owned session record at runtime launch and registers it on the sidecar wrapper before each prompt or compaction request. A reverse <code>project.instructions.resolve</code> request uses that binding and ignores any root supplied by sidecar payload. The sidecar keeps a per-prompt claim map keyed by the registered root and target directory, reuses both successful results and the best-effort fallback for later tools in the same prompt, and clears the map before the next prompt so edits stay visible across messages. Tool timing reports preflight separately from <code>hostRttMs</code>.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Preflight no longer adds a <code>session.get</code> round trip, and repeated tools in one directory skip duplicate resolver IPC.</li><li>The ADR 0037 boundary holds: the sidecar picks only the target path.</li><li>A resolver timeout still falls back to the base chain without borrowing a sibling directory&#39;s instructions.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0044-session-bound-project-instruction-preflight.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0044SessionBoundProjectInstructionPreflight = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0044SessionBoundProjectInstructionPreflight as default
};

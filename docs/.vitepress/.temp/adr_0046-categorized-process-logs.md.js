import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0046: Categorized process log files","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0046-categorized-process-logs.md","filePath":"adr/0046-categorized-process-logs.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0046-categorized-process-logs.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0046-categorized-process-log-files" tabindex="-1">ADR 0046: Categorized process log files <a class="header-anchor" href="#adr-0046-categorized-process-log-files" aria-label="Permalink to &quot;ADR 0046: Categorized process log files&quot;">​</a></h1><ul><li>Status: Accepted; timing-specific clauses superseded by ADR 0212</li><li>Date: 2026-08-02</li><li>Related: D082, D182, D183, ADR 0212</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The M5 logger bounded growth by splitting app, host, and agent output into three rotating files, but session activity, tool timing, provider diagnostics, and lifecycle noise still shared one file, so tracing a single failure meant scanning everything. Child stderr also arrived in arbitrary chunks and Rust tracing colors were persisted as escape sequences.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Keep <code>app</code>, <code>host</code>, and <code>agent</code> as top-level channels but write each into <code>logs/&lt;channel&gt;/&lt;category&gt;.log</code>, with main-process call sites declaring an explicit category, host and agent stderr classified by marker, timing records under <code>timing</code>, and unknown output under <code>runtime</code>. Every NDJSON record carries the category, child stderr is buffered by line, UTF-8 is decoded at the stream boundary, and ANSI is stripped before writing; the 5 MB / two rotated files policy applies per category file, rotation and disk failures stay non-fatal, and legacy flat files are left readable but receive no new records.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Investigations open only the relevant stream, and timing records stay greppable at <code>host/timing.log</code> and <code>agent/timing.log</code>.</li><li>The folder holds more, smaller single-purpose files.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>One file per channel relying on the <code>category</code> field: keeps the scan problem.</li><li>One file per session: unbounded counts, and boot, provider, and process failures have no session owner.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0046-categorized-process-logs.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0046CategorizedProcessLogs = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0046CategorizedProcessLogs as default
};

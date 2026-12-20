import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0234: Keep project memory host-owned and path-scoped","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0234-project-owned-memory-context.md","filePath":"adr/0234-project-owned-memory-context.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0234-project-owned-memory-context.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0234-keep-project-memory-host-owned-and-path-scoped" tabindex="-1">ADR 0234: Keep project memory host-owned and path-scoped <a class="header-anchor" href="#adr-0234-keep-project-memory-host-owned-and-path-scoped" aria-label="Permalink to &quot;ADR 0234: Keep project memory host-owned and path-scoped&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-12</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Projects need a durable memory surface similar to ChatGPT Projects, and renderer preferences cannot own model context: they are presentation state and give no host-enforced boundary when a session switches projects.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Store one user-authored memory collection per canonical project path in the host <code>kv</code> table under the <code>projectMemory</code> namespace, with normalized <code>entries-v1</code> entries and a host-derived plain-text <code>content</code> projection. Electron main loads the value for the session-bound project path, and the runtime renders it after project instructions as explicitly user-provided context and compares it when deciding whether an idle runtime can be reused.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Memory survives renderer restarts and is isolated by canonical project path, with legacy <code>content</code>-only records readable as one untitled entry.</li><li>Changing memory retires the next reusable runtime so a follow-up prompt sees the new value.</li><li>No migration is needed, and ADR 0249&#39;s project-group identity leaves path-scoped records as the compatibility behavior.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep memory in renderer preferences — rejected: presentation state cannot be the host-enforced boundary.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0234-project-owned-memory-context.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0234ProjectOwnedMemoryContext = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0234ProjectOwnedMemoryContext as default
};

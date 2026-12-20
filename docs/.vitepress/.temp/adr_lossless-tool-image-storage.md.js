import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Lossless tool-image storage and bounded history mutations","description":"","frontmatter":{},"headers":[],"relativePath":"adr/lossless-tool-image-storage.md","filePath":"adr/lossless-tool-image-storage.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/lossless-tool-image-storage.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-lossless-tool-image-storage-and-bounded-history-mutations" tabindex="-1">ADR: Lossless tool-image storage and bounded history mutations <a class="header-anchor" href="#adr-lossless-tool-image-storage-and-bounded-history-mutations" aria-label="Permalink to &quot;ADR: Lossless tool-image storage and bounded history mutations&quot;">​</a></h1><ul><li>Status: Implemented candidate</li><li>Date: 2026-10-26</li><li>Issue: #1868</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>MCP images are duplicated in structured content/details and exact JSON text mirrors, so a long screenshot session can exceed the 64 MiB incoming RPC frame limit when Desktop uploads its retained history.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Store each image once per record in reversible, storage-private image tables and text templates inside Host-owned self-contained files and the Desktop outbox, and decode before business consumers see the data. Public RPC/plugin shapes, legacy file reads, and the 64 MiB limit with explicit failure semantics stay unchanged; a backed-up version-only DB migration keeps older binaries from misreading new records, and legacy files convert only at write through verified temporary files with atomic replacement. Remaining history operations use additive ID commands next to the existing full-upload APIs.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Visible, plugin, and model values are unchanged; revisions and forks stay self-contained and may each own a copy.</li><li>New code reads legacy data, while older applications cannot open the upgraded profile.</li><li>Unique histories beyond 64 MiB stay usable through IDs; arbitrary oversized requests still fail.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/lossless-tool-image-storage.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const losslessToolImageStorage = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  losslessToolImageStorage as default
};

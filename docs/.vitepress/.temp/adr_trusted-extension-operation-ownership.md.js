import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Trusted extension operation ownership","description":"","frontmatter":{},"headers":[],"relativePath":"adr/trusted-extension-operation-ownership.md","filePath":"adr/trusted-extension-operation-ownership.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/trusted-extension-operation-ownership.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-trusted-extension-operation-ownership" tabindex="-1">ADR: Trusted extension operation ownership <a class="header-anchor" href="#adr-trusted-extension-operation-ownership" aria-label="Permalink to &quot;ADR: Trusted extension operation ownership&quot;">​</a></h1><ul><li>Status: Implemented candidate</li><li>Related: #816, #788, ADR 0214, ADR 0215, spec 07-plugins/16</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Retiring a hook wait alone leaves SDK subprocesses and UI requests alive, so commands and tools can resume after Stop and publish work into the next turn, and because trusted modules run in-process a deadline cannot terminate arbitrary JavaScript.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Give each factory, event handler, command, and tool execution an invocation scope propagated through async context and retired on completion, timeout, cancellation, and disposal, then guard SDK calls against that original scope. Contexts and tools receive a cooperative signal, SDK subprocess groups are owned and terminated, and UI cancellation is addressed by session, extension, and request ID. The event and load budget is preserved but not imposed on commands or tools, and calls already admitted to Host persistence survive a cancelled JavaScript wait.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>SDK work detached from a completed callback must move into an awaited command or tool, and a cancelled command stops instead of continuing through dismissed prompts.</li><li>Direct Node operations, escaped process groups, and synchronous JavaScript stay outside the cancellation guarantee, while the UI wire contract gains optional request identity and prompt retirement.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/trusted-extension-operation-ownership.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const trustedExtensionOperationOwnership = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  trustedExtensionOperationOwnership as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR response-annotations: Response Annotations as Prompt Attachments","description":"","frontmatter":{},"headers":[],"relativePath":"adr/response-annotations.md","filePath":"adr/response-annotations.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/response-annotations.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-response-annotations-response-annotations-as-prompt-attachments" tabindex="-1">ADR response-annotations: Response Annotations as Prompt Attachments <a class="header-anchor" href="#adr-response-annotations-response-annotations-as-prompt-attachments" aria-label="Permalink to &quot;ADR response-annotations: Response Annotations as Prompt Attachments&quot;">​</a></h1><blockquote><p>Superseded by ADR 0268.</p></blockquote><ul><li>Status: Superseded by ADR 0268</li><li>Date: 2026-09-11</li><li>Amends: D-LOCAL-message-quotes decision 3 (for assistant turns)</li><li>Preserves: D209, D301, D097, D128</li><li>Related: ADR message-quotes-and-side-chats, E2E-CHAT-annotation-attachments, E2E-CHAT-annotation-session-state · Amendment: 2026-09-12 (comment editor)</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Quoting as a draft edit copied the model&#39;s words into the draft the user was writing, so &quot;refer to this pass&quot; became indistinguishable from &quot;write this text myself&quot; and several references collapsed into one unaddressable block.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Selecting text in an assistant turn attached a numbered annotation instead of editing the draft: annotations were renderer-owned session state in capture order, each with its own comment, sent as a <code>&lt;response-annotations&gt;</code> block ahead of the user&#39;s request while the visible draft stayed the user&#39;s own words. The answer body was never decorated by the app — only a model-written <code>:codex-annotation{index=&quot;N&quot;}</code> citation rendered as a marker — and a later amendment replaced the silent attach with a comment editor and an annotation list disclosure in the composer. No host protocol, storage schema, IPC channel, or permission changed.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The model received each annotated pass as a numbered data item while the user&#39;s prompt stayed exactly what the user typed.</li><li>Annotations were lost on relaunch and after the send that carried them.</li><li>The draft quote from D-LOCAL-message-quotes survived for user messages and side-chat handoff.</li></ul><p>Superseded by <a href="./0268-remove-quotes-annotations-and-side-chats">ADR 0268</a>.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/response-annotations.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const responseAnnotations = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  responseAnnotations as default
};

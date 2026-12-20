import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0077: Add an interactive multi-question asktool","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0077-asktool-interactive-multi-question-flow.md","filePath":"adr/0077-asktool-interactive-multi-question-flow.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0077-asktool-interactive-multi-question-flow.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0077-add-an-interactive-multi-question-asktool" tabindex="-1">ADR 0077: Add an interactive multi-question asktool <a class="header-anchor" href="#adr-0077-add-an-interactive-multi-question-asktool" aria-label="Permalink to &quot;ADR 0077: Add an interactive multi-question asktool&quot;">​</a></h1><ul><li>Status: Accepted for implementation (amended 2026-09-27: question and option text render as Markdown for display only)</li><li>Date: 2026-08-12</li><li>Related: E2E-123</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The model needs a structured way to collect several user decisions without drafting chat prose or permission requests. The user may answer one question at a time, select multiple options, add custom text, skip, or decline the prompt, and an unanswered call still needs a stable tool output.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li>A built-in <code>asktool</code>, available in every operating mode, emits a typed <code>asktool_request</code> event and pauses the runtime until the renderer resolves it through <code>pi-desktop/agent/askTool/resolve</code>.</li><li>The request carries ordered question text, option labels, and an optional multi-select flag; the renderer adds a custom text-input option and shows one question at a time.</li><li>Skip and decline resolve to <code>null</code>, answers carry selected labels and custom text, and there is no timeout.</li><li>Resolved values become tool content: <code>question：answer</code> per line, <code>\\n---\\n</code> between questions, empty for null answers.</li></ol><p>Question and option text may use CommonMark or GFM, projected as safe phrasing content; selection and tool output keep the normalized source strings.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The model receives a compact, deterministic tool result.</li><li>The wait sits outside host permission policy and cannot grant a capability.</li><li>Aborting a turn completes the pending call with skipped values.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0077-asktool-interactive-multi-question-flow.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0077AsktoolInteractiveMultiQuestionFlow = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0077AsktoolInteractiveMultiQuestionFlow as default
};

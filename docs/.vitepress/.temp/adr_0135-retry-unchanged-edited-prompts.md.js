import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0135: Retry unchanged edited prompts","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0135-retry-unchanged-edited-prompts.md","filePath":"adr/0135-retry-unchanged-edited-prompts.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0135-retry-unchanged-edited-prompts.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0135-retry-unchanged-edited-prompts" tabindex="-1">ADR 0135: Retry unchanged edited prompts <a class="header-anchor" href="#adr-0135-retry-unchanged-edited-prompts" aria-label="Permalink to &quot;ADR 0135: Retry unchanged edited prompts&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-31</li><li>Related: D137, D274, E2E-073, issue #23</li><li>Amends: D137</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The user-message editor is an edit-and-resend workflow, but its primary action was labeled Send and treated an unchanged prompt as a no-op, so an explicit request to replay a turn appeared inert.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Confirming a valid user-prompt edit always dispatches the existing <code>editUserMessage</code> / Regenerate path whether or not the text changed, with the inline primary action localized as Retry and Cmd/Ctrl+Enter invoking it, while Escape and Cancel keep their cancel behavior. Retry retains the existing attachment handling, slash-command expansion, identity-based truncation, and D109 revision archive, and adds no IPC, storage, host-protocol, or runtime contract change.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Replaying an unchanged prompt creates a fresh assistant turn and archives the replaced answer tail in the existing revision pager.</li><li>The labels distinguish retrying a turn from sending a new prompt and from cancelling the edit.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep unchanged edits as a no-op: rejected, it is the behavior reported in issue #23.</li><li>Keep the primary label as Send: rejected, the action replays the selected prompt through Regenerate rather than appending a new one.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0135-retry-unchanged-edited-prompts.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0135RetryUnchangedEditedPrompts = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0135RetryUnchangedEditedPrompts as default
};

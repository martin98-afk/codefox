import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Steering waits for confirmed tool settlement","description":"","frontmatter":{},"headers":[],"relativePath":"adr/steering-local-tool-interruption.md","filePath":"adr/steering-local-tool-interruption.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/steering-local-tool-interruption.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-steering-waits-for-confirmed-tool-settlement" tabindex="-1">ADR: Steering waits for confirmed tool settlement <a class="header-anchor" href="#adr-steering-waits-for-confirmed-tool-settlement" aria-label="Permalink to &quot;ADR: Steering waits for confirmed tool settlement&quot;">​</a></h1><ul><li>Status: Accepted (supersedes the started-tool behavior in ADR active-turn-steering)</li><li>Date: 2026-11-06</li><li>Related: active-turn-steering, issue #2131</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>An indefinitely running tool prevents accepted steering from reaching the model, while continuing before a mutating operation stops can cause conflicting side effects.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Accepted steering cancels local foreground Bash and read operations owned by the current turn and reaches the model only after they settle, without Stop&#39;s bounded grace period; unstarted calls are skipped, TaskWait yields while delegates continue, and background commands are retained. Remote workspace calls cannot acknowledge settlement through their abort path, so steering does not cancel them, and a shell lifecycle failure, remote failure, or uncertain external timeout waits for explicit Stop while the UI reports the pending operation.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>A hung or unreachable Host may still require Stop; steering keeps the same turn, model, workspace, and permissions, and leaves the Host&#39;s cancellation and process ownership authoritative.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/steering-local-tool-interruption.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const steeringLocalToolInterruption = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  steeringLocalToolInterruption as default
};

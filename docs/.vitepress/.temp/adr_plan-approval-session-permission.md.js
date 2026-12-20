import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse(`{"title":"ADR: Plan approval defaults to the owning Session's permission","description":"","frontmatter":{},"headers":[],"relativePath":"adr/plan-approval-session-permission.md","filePath":"adr/plan-approval-session-permission.md","lastUpdated":1797749727000}`);
const _sfc_main = { name: "adr/plan-approval-session-permission.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-plan-approval-defaults-to-the-owning-session-s-permission" tabindex="-1">ADR: Plan approval defaults to the owning Session&#39;s permission <a class="header-anchor" href="#adr-plan-approval-defaults-to-the-owning-session-s-permission" aria-label="Permalink to &quot;ADR: Plan approval defaults to the owning Session&#39;s permission&quot;">​</a></h1><ul><li>Status: Accepted; amends ADR 0053 and ADR 0158</li><li>Date: 2026-11-13</li><li>Related: ADR 0053, ADR 0158</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The approval card used a device-wide remembered execution mode falling back to Ask independently of the Session, so an Auto Session could enter Plan, approve with the main button, and return to Agent in Ask, while another Session&#39;s remembered Auto choice could replace an Ask Session&#39;s policy.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Plan and legacy Goal approval initialize from the owning Session&#39;s effective permission — explicit Session mode, global default for inherit or unavailable values, then Ask — refreshed when the proposal or the effective permission inputs change, and the legacy renderer-local <code>pi.desktop.planApprovalMode</code> preference is ignored and no longer written. The explicit Ask / Accept edits / Auto choices remain part of the approval request, while Host validation, proposal identity, artifact ownership, and the atomic approved-mode write are unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The same Session carries its effective permission through Plan approval, and an explicit choice still changes it; already-changed Sessions are not restored.</li><li>No storage migration is needed.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep device-wide history as the default: retains cross-Session policy changes.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/plan-approval-session-permission.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const planApprovalSessionPermission = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  planApprovalSessionPermission as default
};

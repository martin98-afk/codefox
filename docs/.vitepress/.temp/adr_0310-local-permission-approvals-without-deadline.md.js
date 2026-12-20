import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0310: Keep local permission approvals pending until resolved","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0310-local-permission-approvals-without-deadline.md","filePath":"adr/0310-local-permission-approvals-without-deadline.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0310-local-permission-approvals-without-deadline.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0310-keep-local-permission-approvals-pending-until-resolved" tabindex="-1">ADR 0310: Keep local permission approvals pending until resolved <a class="header-anchor" href="#adr-0310-keep-local-permission-approvals-pending-until-resolved" aria-label="Permalink to &quot;ADR 0310: Keep local permission approvals pending until resolved&quot;">​</a></h1><ul><li>Status: Accepted for implementation</li><li>Date: 2026-09-29</li><li>Amends: D005 / <a href="./0011-host-rpc-and-storage-defaults">ADR 0011</a></li><li>Related: D636, issue #1214, E2E-017</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The local <code>ask</code> flow showed a 120-second countdown and then denied the request in host-core, with the same deadline copied into the renderer card, the pending-permission snapshot, and the transport budgets, so a user who missed the card made an unintended decision.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>A local permission-gated <code>tools.execute</code> request stays pending until the user chooses Allow once, Allow for session, or Deny, until the tool call or turn is cancelled, or until the host or sidecar shuts down. The renderer shows no countdown, host-core never expires these requests, <code>permissions.pending</code> returns every open request without <code>timeoutMs</code>, <code>expiresAt</code>, or <code>remainingMs</code>, and the transport sets no deadline for <code>tools.execute</code>. Tool execution budgets, Plan/Goal approval lifetimes, and RACP broker lifetimes are unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users can leave a permission card unanswered without an automatic denial, at the cost of a turn that stays paused until explicit cancellation.</li><li>The local permission wire shape loses its misleading expiry, while other RPCs keep their finite transport deadlines.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0310-local-permission-approvals-without-deadline.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0310LocalPermissionApprovalsWithoutDeadline = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0310LocalPermissionApprovalsWithoutDeadline as default
};

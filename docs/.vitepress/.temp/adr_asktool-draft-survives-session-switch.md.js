import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR asktool-draft-survives-session-switch: AskTool drafts survive a card remount","description":"","frontmatter":{},"headers":[],"relativePath":"adr/asktool-draft-survives-session-switch.md","filePath":"adr/asktool-draft-survives-session-switch.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/asktool-draft-survives-session-switch.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-asktool-draft-survives-session-switch-asktool-drafts-survive-a-card-remount" tabindex="-1">ADR asktool-draft-survives-session-switch: AskTool drafts survive a card remount <a class="header-anchor" href="#adr-asktool-draft-survives-session-switch-asktool-drafts-survive-a-card-remount" aria-label="Permalink to &quot;ADR asktool-draft-survives-session-switch: AskTool drafts survive a card remount&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-10-20</li><li>Issues: #1765</li><li>Amends: the &quot;Request transitions&quot; rule in <code>docs/spec/04-ux/11-asktool-question-card.md</code></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The card&#39;s question index and draft answers were component state, but <code>Composer</code> renders the card only while the active session has a head ask, so a session switch unmounted it and returning to the same pending ask remounted a fresh card at question one with every answer cleared. The spec froze that opposite behavior by treating drafts as local to the mounted card.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Draft answers and the open question index live in the app store keyed by <code>requestId</code> (<code>askDrafts</code>), and <code>AskToolCard</code> reads and writes that entry instead of owning <code>useState</code>, so unmounting and remounting the same request is harmless and a missing entry falls back lazily to an empty draft without seeding the store during render. The draft is dropped when the ask is resolved or dismissed, when its tool call finishes, when the session&#39;s asks are cleared, and when a pending-queue reconcile removes the ask; drafts stay renderer memory like <code>pendingAsks</code>, are not persisted across a restart, and never leak between requests.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Returning to the same pending ask keeps the selected options, custom text, skipped markers, and open question.</li><li><code>AskToolCard</code> becomes a controlled view over store state with no draft-local <code>useState</code>, and resolved, dismissed, or removed asks leave no draft behind.</li><li>The &quot;Request transitions&quot; rule is amended: drafts belong to the request, not to the mounted card instance.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/asktool-draft-survives-session-switch.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const asktoolDraftSurvivesSessionSwitch = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  asktoolDraftSurvivesSessionSwitch as default
};

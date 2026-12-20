import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0042: Message-scoped inline review cards","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0042-message-scoped-inline-review-cards.md","filePath":"adr/0042-message-scoped-inline-review-cards.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0042-message-scoped-inline-review-cards.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0042-message-scoped-inline-review-cards" tabindex="-1">ADR 0042: Message-scoped inline review cards <a class="header-anchor" href="#adr-0042-message-scoped-inline-review-cards" aria-label="Permalink to &quot;ADR 0042: Message-scoped inline review cards&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0043</li><li>Date: 2026-08-02</li><li>Related: <a href="./../spec/04-ux/01-ui-ia">01-ui-ia</a> · decision D451 · E2E-057</li><li>Supersedes: D140&#39;s global transcript Review changes entry</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>One session-owned Review changes command summarized the whole dirty working tree, detached from the Write/Edit row that caused the change.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Render one compact <code>InlineReviewCard</code> after a successful workspace Write/Edit row, scoped by the workspace path in that tool result and fed by the existing bounded Git diff, with no new renderer-owned diff or ownership map.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Review stayed next to the operation that produced it, without a panel tab.</li><li>A card tracked the live working-tree diff for its path.</li></ul><p>Superseded by <a href="./0043-message-owned-review-snapshots-and-rollback">ADR 0043</a>, which made review state message-owned.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0042-message-scoped-inline-review-cards.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0042MessageScopedInlineReviewCards = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0042MessageScopedInlineReviewCards as default
};

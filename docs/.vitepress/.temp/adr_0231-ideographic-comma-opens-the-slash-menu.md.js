import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0231: Ideographic Comma Opens the Composer Slash Menu","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0231-ideographic-comma-opens-the-slash-menu.md","filePath":"adr/0231-ideographic-comma-opens-the-slash-menu.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0231-ideographic-comma-opens-the-slash-menu.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0231-ideographic-comma-opens-the-composer-slash-menu" tabindex="-1">ADR 0231: Ideographic Comma Opens the Composer Slash Menu <a class="header-anchor" href="#adr-0231-ideographic-comma-opens-the-composer-slash-menu" aria-label="Permalink to &quot;ADR 0231: Ideographic Comma Opens the Composer Slash Menu&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-11</li><li>Amends: D123, D139, ADR 0024</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The composer <code>/</code> menu mirrors the pi CLI grammar, where the trigger is an ASCII <code>/</code> as the very first character of the draft. A Chinese IME produces <code>、</code> (U+3001, ideographic comma) for that keystroke, so the user must switch input methods to reach the command menu. In-flight IME composition is already ignored (D139), leaving only the alias missing.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>A <code>、</code> committed as the first character of an empty draft is rewritten to <code>/</code> before trigger detection, after which the draft is an ordinary slash invocation with the same menu, filtering, and send path. Only that position is rewritten: the draft must have been empty before the keystroke, so a later <code>、</code> inside existing text stays ordinary punctuation. The rewrite is a pure string function in the shared composer-trigger module, and the <code>@</code> file menu is unaffected.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Chinese IME users reach <code>/new</code>, <code>/compact</code>, mode aliases, template and plugin commands, and Skills without leaving the input method.</li><li>A message genuinely starting with <code>、</code> in an empty composer is rewritten, which keeps the substitution visible instead of altering text mid-sentence.</li><li>No IPC, storage, or autocomplete-source change is required.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Accept <code>、</code> as another trigger in <code>detectTrigger</code>: rejected, the draft would keep a character the send path must understand.</li><li>Rewrite every <code>、</code>: rejected, it corrupts ordinary prose.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0231-ideographic-comma-opens-the-slash-menu.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0231IdeographicCommaOpensTheSlashMenu = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0231IdeographicCommaOpensTheSlashMenu as default
};

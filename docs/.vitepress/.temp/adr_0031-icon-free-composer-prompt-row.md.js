import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0031: Keep composer prompt rows free of brand icons","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0031-icon-free-composer-prompt-row.md","filePath":"adr/0031-icon-free-composer-prompt-row.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0031-icon-free-composer-prompt-row.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0031-keep-composer-prompt-rows-free-of-brand-icons" tabindex="-1">ADR 0031: Keep composer prompt rows free of brand icons <a class="header-anchor" href="#adr-0031-keep-composer-prompt-rows-free-of-brand-icons" aria-label="Permalink to &quot;ADR 0031: Keep composer prompt rows free of brand icons&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-28</li><li>Related: D054, D094, D160</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>D054 and D094 put the canonical PI-Desktop logo beside an empty draft in the thread-docked composer while the home composer dropped the cue, so the two prompt rows disagreed and the leftover mark spent input width on no navigation, status, or runtime meaning.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Home and thread-docked prompt rows render no leading brand icon, and draft text and placeholder ink start at the input row&#39;s standard content gutter with no reserved space. The renderer <code>BrandLogo</code> component keeps the canonical asset for the home hero, sidebar, splash, Dock, application menu, and About identity, and session-creation controls keep their message-plus icon. This supersedes only D054&#39;s leading brand cue and D094&#39;s docked-composer logo placement; naming and the remaining brand-asset requirements are unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Home and transcript composers share one icon-free prompt-row boundary.</li><li>The textarea gains the width the logo and its gap took.</li><li>Brand recognition moves to the surrounding shell, not a text-entry surface.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep the docked logo: preserves inconsistent input-row anatomy for no state or action.</li><li>Add the logo to the home composer: repeats decorative chrome in both text-entry surfaces.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0031-icon-free-composer-prompt-row.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0031IconFreeComposerPromptRow = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0031IconFreeComposerPromptRow as default
};

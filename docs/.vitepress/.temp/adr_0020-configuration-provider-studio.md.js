import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0020: Configuration provider studio","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0020-configuration-provider-studio.md","filePath":"adr/0020-configuration-provider-studio.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0020-configuration-provider-studio.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0020-configuration-provider-studio" tabindex="-1">ADR 0020: Configuration provider studio <a class="header-anchor" href="#adr-0020-configuration-provider-studio" aria-label="Permalink to &quot;ADR 0020: Configuration provider studio&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-07-26</li><li>Related: <a href="./0013-compact-settings-directory">ADR 0013</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Agent/Configuration showed defaults and providers as stacked rows and one dense form, which buried the default provider and felt like a raw CRUD form. Both stay in that section per ADR 0013, so only presentation and density change.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Agent/Configuration becomes a provider studio: a compact Defaults card for the default provider/model pair, a vendor-account section with one row per OAuth account offering edit, test connection, and remove, a modal OpenAI-compatible add/edit composer, and card-based provider management with secret badges, thinking presets, test connection, make default, and delete. Secrets remain write-only after save and no new rail destination appears.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Several providers and accounts stay scannable without a summary hero.</li><li>Empty and populated states both offer a clear next action.</li><li>Vendor presets can later land as composer entries without touching the rail.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep the dense stacked form: rejected; it only optimizes for first entry.</li><li>Split Providers into its own rail destination: rejected; ADR 0013 merged it into Agent/Configuration on purpose.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0020-configuration-provider-studio.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0020ConfigurationProviderStudio = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0020ConfigurationProviderStudio as default
};

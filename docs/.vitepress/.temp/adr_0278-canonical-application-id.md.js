import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0278: Canonical Application ID net.aiuo.pi-desktop","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0278-canonical-application-id.md","filePath":"adr/0278-canonical-application-id.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0278-canonical-application-id.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0278-canonical-application-id-net-aiuo-pi-desktop" tabindex="-1">ADR 0278: Canonical Application ID <code>net.aiuo.pi-desktop</code> <a class="header-anchor" href="#adr-0278-canonical-application-id-net-aiuo-pi-desktop" aria-label="Permalink to &quot;ADR 0278: Canonical Application ID \`net.aiuo.pi-desktop\`&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-17</li><li>Amends: D141, D371, ADR 0204</li><li>Related: Issue #524 · E2E-196b</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The product advertised <code>com.pi-desktop.app</code> although the owner domain is <code>net.aiuo.pi-desktop</code>, and default unsigned macOS packs left Electron&#39;s adhoc signature on <code>PI-Desktop.app</code>, so <code>usernotificationsd</code> refused every request for the product bundle ID (issue #524). Adhoc signing itself is not the defect: the identifier must equal <code>CFBundleIdentifier</code>.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li>The canonical application ID is <strong><code>net.aiuo.pi-desktop</code></strong>, used as <code>APP_ID</code>, electron-builder <code>appId</code>, macOS <code>CFBundleIdentifier</code>, the unsigned-helper bundle ID, and the Windows AppUserModelID, with <code>net.aiuo.pi-desktop.dev</code> on development macOS hosts.</li><li>NSIS and AppUserModelID follow the same ID, so existing <code>com.pi-desktop.app</code> installs become a new identity.</li><li>Unsigned GitHub macOS packs do not re-sign the outer bundle, because an <code>afterPack</code> adhoc <code>codesign</code> fails while nested helpers are unsigned; issue #524 stays open on that lane.</li></ol><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Unsigned macOS artifacts keep Electron&#39;s outer identifier, while signed builds use Developer ID with the product bundle ID.</li><li>Windows upgrades from a <code>com.pi-desktop.app</code> install appear as a new product identity, possibly with a parallel shortcut.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep <code>com.pi-desktop.app</code> and only re-sign — rejected: the owner domain is <code>net.aiuo.pi-desktop</code>.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0278-canonical-application-id.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0278CanonicalApplicationId = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0278CanonicalApplicationId as default
};

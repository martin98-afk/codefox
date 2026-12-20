import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0309: Remove bundled macOS first-launch guidance","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0309-remove-macos-first-launch-artifacts.md","filePath":"adr/0309-remove-macos-first-launch-artifacts.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0309-remove-macos-first-launch-artifacts.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0309-remove-bundled-macos-first-launch-guidance" tabindex="-1">ADR 0309: Remove bundled macOS first-launch guidance <a class="header-anchor" href="#adr-0309-remove-bundled-macos-first-launch-guidance" aria-label="Permalink to &quot;ADR 0309: Remove bundled macOS first-launch guidance&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-27</li><li>Amends: D457 / <a href="./0296-macos-signed-dmg-two-icon-install">ADR 0296</a>, the macOS distribution provisions of <a href="./0232-macos-dmg-text-only-opening-guidance">ADR 0232</a> and <a href="./0204-unsigned-macos-first-launch-helper">ADR 0204</a></li><li>Related: D634, E2E-196b</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The signed and notarized macOS lane no longer needs an unsigned first-launch workaround, and the bundled helper and text note imply that users should bypass Gatekeeper.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Neither the macOS DMG nor the ZIP includes <code>PI-Desktop-macOS-open.command</code>, <code>PI-Desktop-macOS-opening-help.txt</code>, or any other quarantine-clearing helper or opening note, and the ZIP contains <code>PI-Desktop.app</code> at its root. Signing, notarization, stapling, and updater behavior stay unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Both macOS package formats omit the two first-launch guidance files.</li><li>Unsigned debug builds ship no Gatekeeper workaround and are not equivalent to signed releases.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0309-remove-macos-first-launch-artifacts.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0309RemoveMacosFirstLaunchArtifacts = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0309RemoveMacosFirstLaunchArtifacts as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0296: Signed macOS DMG is a two-icon install","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0296-macos-signed-dmg-two-icon-install.md","filePath":"adr/0296-macos-signed-dmg-two-icon-install.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0296-macos-signed-dmg-two-icon-install.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0296-signed-macos-dmg-is-a-two-icon-install" tabindex="-1">ADR 0296: Signed macOS DMG is a two-icon install <a class="header-anchor" href="#adr-0296-signed-macos-dmg-is-a-two-icon-install" aria-label="Permalink to &quot;ADR 0296: Signed macOS DMG is a two-icon install&quot;">​</a></h1><ul><li>Status: Accepted; ZIP guidance superseded by D634 / <a href="./0309-remove-macos-first-launch-artifacts">ADR 0309</a></li><li>Date: 2026-09-19</li><li>Deciders: PI-Desktop release maintainers</li><li>Amends: <a href="./0232-macos-dmg-text-only-opening-guidance">ADR 0232</a>, <a href="./0204-unsigned-macos-first-launch-helper">ADR 0204</a></li><li>Related: D457, D450, D634 / <a href="./0289-signed-macos-github-releases">ADR 0289</a>, <a href="./0309-remove-macos-first-launch-artifacts">ADR 0309</a>, E2E-196b, E2E-196c</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Official GitHub Release DMGs are Developer ID-signed and notarized (ADR 0289), yet they still showed the unsigned first-launch note from ADR 0232, which is no longer the install path for tagged builds and made the installer look like an error dialog.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li>The macOS DMG contains only <code>PI-Desktop.app</code> and the Applications link on a branded dark plate: no opening-help note and no <code>PI-Desktop-macOS-open.command</code>.</li><li><em>(D634 / ADR 0309)</em> The ZIP ships neither artifact, and no other bundled quarantine-clearing helper, in signed releases and unsigned local or debug builds alike.</li><li>The DMG artwork is generated from the canonical app icon by <code>scripts/make-dmg-background.py</code>; the PNG pair is never hand-edited.</li></ol><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>A tagged artifact installs with one drag-to-Applications gesture, unsigned local builds fall back to the documented <code>xattr</code> command, and the plate caption stays English with a quiet Chinese line.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0296-macos-signed-dmg-two-icon-install.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0296MacosSignedDmgTwoIconInstall = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0296MacosSignedDmgTwoIconInstall as default
};

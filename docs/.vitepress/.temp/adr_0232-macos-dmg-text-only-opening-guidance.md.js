import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0232: Keep macOS DMG Opening Guidance Text-Only","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0232-macos-dmg-text-only-opening-guidance.md","filePath":"adr/0232-macos-dmg-text-only-opening-guidance.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0232-macos-dmg-text-only-opening-guidance.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0232-keep-macos-dmg-opening-guidance-text-only" tabindex="-1">ADR 0232: Keep macOS DMG Opening Guidance Text-Only <a class="header-anchor" href="#adr-0232-keep-macos-dmg-opening-guidance-text-only" aria-label="Permalink to &quot;ADR 0232: Keep macOS DMG Opening Guidance Text-Only&quot;">​</a></h1><ul><li>Status: Superseded for macOS distribution by D634 / <a href="./0309-remove-macos-first-launch-artifacts">ADR 0309</a></li><li>Date: 2026-09-12</li><li>Amends: D371 / <a href="./0204-unsigned-macos-first-launch-helper">ADR 0204</a></li><li>Related: <a href="./0296-macos-signed-dmg-two-icon-install">ADR 0296</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>D371 made the unsigned macOS helper visible in every distribution, but the DMG&#39;s primary action is the normal install to Applications, and the fallback matters only when a trusted unsigned app does not open. The DMG needed that fallback discoverable without an executable command item beside the normal action.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The macOS DMG contained the app, the Applications link, and an opening-help note shown in Finder as <code>If app won&#39;t open, read this.txt</code>, but not the executable <code>PI-Desktop-macOS-open.command</code>. The ZIP kept both <code>PI-Desktop-macOS-opening-help.txt</code> and <code>PI-Desktop-macOS-open.command</code> at its root under D371&#39;s fixed-path, bundle-id, quarantine-only, and no-<code>sudo</code> boundaries, and the shared note led with <code>xattr -r -d com.apple.quarantine /Applications/PI-Desktop.app</code>, limited to trusted unsigned builds.</p><h2 id="superseded" tabindex="-1">Superseded <a class="header-anchor" href="#superseded" aria-label="Permalink to &quot;Superseded&quot;">​</a></h2><p>D457 / ADR 0296 dropped the note from official signed DMGs, leaving the two-icon install row alone, and D634 / ADR 0309 stopped shipping the note or the helper in either the DMG or the ZIP. The ZIP helper provisions above are historical.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0232-macos-dmg-text-only-opening-guidance.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0232MacosDmgTextOnlyOpeningGuidance = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0232MacosDmgTextOnlyOpeningGuidance as default
};

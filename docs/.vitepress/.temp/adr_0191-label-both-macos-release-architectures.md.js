import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0191: Label Both macOS Release Architectures","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0191-label-both-macos-release-architectures.md","filePath":"adr/0191-label-both-macos-release-architectures.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0191-label-both-macos-release-architectures.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0191-label-both-macos-release-architectures" tabindex="-1">ADR 0191: Label Both macOS Release Architectures <a class="header-anchor" href="#adr-0191-label-both-macos-release-architectures" aria-label="Permalink to &quot;ADR 0191: Label Both macOS Release Architectures&quot;">​</a></h1><ul><li>Status: Accepted (amended by D450 / ADR 0289: architecture-labelled ZIPs stay the in-app updater payloads and official tag artifacts are signed and notarized)</li><li>Date: 2026-09-09</li><li>Related: D126, D285, D353, D354, D450, ADR 0145, ADR 0289</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>D353 marked native macOS x64 artifacts <code>Intel</code> but left Apple Silicon artifacts with electron-builder&#39;s generic version-only name, so a file such as <code>PI-Desktop-0.14.4.dmg</code> never says whether it contains arm64 or x64 code when both downloads sit in the same release.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li>Both native macOS release lanes pass target-specific artifact patterns to electron-builder.</li><li>The arm64 lane publishes <code>PI-Desktop-&lt;version&gt;-arm64.dmg</code> and <code>-arm64-mac.zip</code>, and the Intel x64 lane publishes the matching <code>-x64.dmg</code> and <code>-x64-mac.zip</code> names.</li><li>The convention covers unsigned and signed workflow paths, and the generated per-architecture updater feeds retain these asset URLs and checksums before the publish job merges them.</li></ol><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users can identify the required installer from its filename alone, and DMG and ZIP names match the release matrix&#39;s <code>arm64</code> and <code>x64</code> values.</li><li>Existing generic arm64 and <code>-Intel</code> x64 names are not reused by future releases.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep the arm64 name generic: leaves one of the two architectures ambiguous.</li><li>Use <code>Intel</code> and <code>Apple-Silicon</code>: the release matrix and Electron target use the standard architecture identifiers.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0191-label-both-macos-release-architectures.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0191LabelBothMacosReleaseArchitectures = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0191LabelBothMacosReleaseArchitectures as default
};

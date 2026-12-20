import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0080: Prewarm the global plugin launcher after boot","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0080-prewarm-global-plugin-launcher.md","filePath":"adr/0080-prewarm-global-plugin-launcher.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0080-prewarm-global-plugin-launcher.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0080-prewarm-the-global-plugin-launcher-after-boot" tabindex="-1">ADR 0080: Prewarm the global plugin launcher after boot <a class="header-anchor" href="#adr-0080-prewarm-the-global-plugin-launcher-after-boot" aria-label="Permalink to &quot;ADR 0080: Prewarm the global plugin launcher after boot&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-13</li><li>Related: ADR 0072, D211, D217</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The global plugin launcher was created lazily on the first Option/Alt+Space invocation, so that press paid for a second <code>BrowserWindow</code>, a sandboxed renderer, the shared renderer bundle, and React mount before anything appeared.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Once Electron is ready, and in parallel with backend and plugin boot, Main starts creating and loading the launcher window hidden. One shared in-flight promise represents that creation, so a shortcut arriving during warm-up joins it instead of raising a blank window or a duplicate renderer. A failed warm-up is logged, destroys the incomplete window, clears the promise, and leaves the shortcut path able to retry. Invocations still set display bounds, show, and focus the retained window, and the launcher still refreshes its plugin catalog on every show, with no IPC, host RPC, permission, protocol, or storage change.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The first post-boot shortcut no longer pays window and renderer load time.</li><li>One hidden sandboxed renderer stays resident for consistent latency.</li><li>Boot never blocks on warm-up, and failure does not disable later launches.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep first-use lazy creation: rejected because it keeps the reported first-launch delay.</li><li>Reuse the main renderer: rejected because a system-wide utility window must work while PI-Desktop is unfocused.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0080-prewarm-global-plugin-launcher.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0080PrewarmGlobalPluginLauncher = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0080PrewarmGlobalPluginLauncher as default
};

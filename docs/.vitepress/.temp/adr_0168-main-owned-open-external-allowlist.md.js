import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0168: Main-owned http(s)/mailto allowlist for openExternal","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0168-main-owned-open-external-allowlist.md","filePath":"adr/0168-main-owned-open-external-allowlist.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0168-main-owned-open-external-allowlist.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0168-main-owned-http-s-mailto-allowlist-for-openexternal" tabindex="-1">ADR 0168: Main-owned http(s)/mailto allowlist for <code>openExternal</code> <a class="header-anchor" href="#adr-0168-main-owned-http-s-mailto-allowlist-for-openexternal" aria-label="Permalink to &quot;ADR 0168: Main-owned http(s)/mailto allowlist for \`openExternal\`&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-06</li><li>Related: ADR 0109, D330, GitHub pull request #45</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Chat markdown, plugin panels, the launcher, OAuth login, and the embedded preview all reach <code>shell.openExternal</code>, and the window-open handlers forwarded raw URLs, so a prompt-injected <code>file:</code>, <code>javascript:</code>, <code>ms-msdt:</code>, or custom scheme could reach an OS protocol handler after one click. Preview and plugin-view handlers used a <code>/^https?:/i</code> prefix check, which is weaker than parsing.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Electron Main owns one parser, <code>parseAllowedExternalUrl</code>: a URL reaches <code>shell.openExternal</code> only when <code>new URL</code> yields <code>http:</code>, <code>https:</code> with a hostname and a written <code>//</code>, or <code>mailto:</code> with an address, and control characters fail closed. Disallowed URLs throw, so window-open handlers catch and ignore, OAuth reports &quot;browser did not open&quot;, and plugins keep <code>INVALID_ARGUMENT</code>.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Custom URI schemes cannot launch OS handlers, while <code>mailto:</code> stays supported and <code>https:alert(1)</code>-style scheme filling is rejected.</li></ul><h2 id="alternatives-considered" tabindex="-1">Alternatives considered <a class="header-anchor" href="#alternatives-considered" aria-label="Permalink to &quot;Alternatives considered&quot;">​</a></h2><ul><li>Block <code>mailto:</code>: rejected; it breaks the documented plugin API and ADR 0109.</li><li>Keep the prefix regex: rejected; it matches <code>https:payload</code> without a host.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0168-main-owned-open-external-allowlist.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0168MainOwnedOpenExternalAllowlist = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0168MainOwnedOpenExternalAllowlist as default
};

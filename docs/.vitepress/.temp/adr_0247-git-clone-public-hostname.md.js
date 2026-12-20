import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0247: Git clone accepts only syntactically public hosts","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0247-git-clone-public-hostname.md","filePath":"adr/0247-git-clone-public-hostname.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0247-git-clone-public-hostname.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0247-git-clone-accepts-only-syntactically-public-hosts" tabindex="-1">ADR 0247: Git clone accepts only syntactically public hosts <a class="header-anchor" href="#adr-0247-git-clone-accepts-only-syntactically-public-hosts" aria-label="Permalink to &quot;ADR 0247: Git clone accepts only syntactically public hosts&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-14</li><li>Related: D416, ADR 0243, ADR 0245</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Home &quot;Clone git project&quot; runs <code>git clone</code> with a user-supplied remote, and the parser rejected <code>file:</code> URLs and embedded passwords but still accepted loopback, RFC1918, link-local, and IPv6 loopback literals. Unlike the market fetchers (ADR 0243 / ADR 0245), git uses its own HTTP and SSH stacks, so a Main-process DNS pin cannot apply.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>parseGitCloneUrl</code> reuses <code>isPublicHostname</code> from the shared network guards for URL hosts and <code>git@host:path</code> hosts, rejecting loopback, unspecified, private, CGNAT, link-local, multicast, reserved, documentation, ULA, site-local, <code>.localhost</code>, <code>.local</code>, and <code>.internal</code> names. Protocols stay <code>https</code>, <code>http</code>, <code>ssh</code>, and <code>git</code>, so SSH and HTTPS GitHub remotes keep working while <code>file:</code> URLs and URL passwords stay rejected. Git still resolves DNS itself, so clone traffic is not pinned and a public hostname resolving to a private address remains accepted residual risk.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Loopback and LAN literal clones fail before <code>git</code> runs; public hosts still clone by name, and a private host by literal IP needs an out-of-app remote.</li><li>That convenience loss is intentional, and the residual rebinding risk is documented rather than pinned as the market fetchers do.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0247-git-clone-public-hostname.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0247GitClonePublicHostname = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0247GitClonePublicHostname as default
};

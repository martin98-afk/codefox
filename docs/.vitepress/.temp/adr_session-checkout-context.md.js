import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Read message-pane Git context from the session checkout","description":"","frontmatter":{},"headers":[],"relativePath":"adr/session-checkout-context.md","filePath":"adr/session-checkout-context.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/session-checkout-context.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-read-message-pane-git-context-from-the-session-checkout" tabindex="-1">ADR: Read message-pane Git context from the session checkout <a class="header-anchor" href="#adr-read-message-pane-git-context-from-the-session-checkout" aria-label="Permalink to &quot;ADR: Read message-pane Git context from the session checkout&quot;">​</a></h1><ul><li>Status: Accepted</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The branch and commits in the message pane should remain useful with every extension disabled. A project-wide Git view includes other conversations&#39; edits, and an isolated conversation may be on a different branch. The file manager&#39;s plugin view is therefore not the authority or the required navigation destination.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Extend <a href="./0329-session-worktree-isolation">the existing host-owned Git boundary</a> with a read-only snapshot keyed by session ID. Host-core resolves its local project or isolated worktree, releases the database lock before running Git, and returns bounded metadata for the captured branch tip. No path, Git arguments, URL, or revision is supplied by the caller.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>This changes neither the repository nor the conversation. Session changes still come from the native Review history and subagents from Task delegations. Collaboration workers remain separate durable sessions. The native views work offline and do not need a Git plugin.</p><h2 id="amendment-keep-history-in-file-manager" tabindex="-1">Amendment: Keep history in File Manager <a class="header-anchor" href="#amendment-keep-history-in-file-manager" aria-label="Permalink to &quot;Amendment: Keep history in File Manager&quot;">​</a></h2><p>The host retains the same session-scoped lookup for the branch and tip, but no longer lists or inspects commits. Native commit preview and inspection would duplicate File Manager&#39;s history view. A compatible File Manager contributes history through the <a href="./plugin-session-context-cards">data-only card interface</a> and owns history navigation. Without that contribution, only the branch label remains; Review and subagent records are independent of the plugin.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/session-checkout-context.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const sessionCheckoutContext = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  sessionCheckoutContext as default
};

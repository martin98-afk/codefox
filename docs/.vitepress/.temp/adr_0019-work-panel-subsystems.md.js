import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0019: Work panel subsystems (embedded browser, git review, file browsing)","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0019-work-panel-subsystems.md","filePath":"adr/0019-work-panel-subsystems.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0019-work-panel-subsystems.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0019-work-panel-subsystems-embedded-browser-git-review-file-browsing" tabindex="-1">ADR 0019: Work panel subsystems (embedded browser, git review, file browsing) <a class="header-anchor" href="#adr-0019-work-panel-subsystems-embedded-browser-git-review-file-browsing" aria-label="Permalink to &quot;ADR 0019: Work panel subsystems (embedded browser, git review, file browsing)&quot;">​</a></h1><ul><li>Status: Superseded in part by ADR 0108 and ADR 0170</li><li>Date: 2026-07-26</li><li>Related: <a href="./0108-remove-built-in-interactive-terminal">ADR 0108</a> · <a href="./0170-work-panel-browser-as-bundled-plugin">ADR 0170</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The work panel docks workspace review, browser preview, file browsing, and, once, an interactive shell beside the conversation. The sandboxed renderer cannot do workspace or window work itself, so each surface needs a host-owned boundary.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li><strong>Browser.</strong> Bundled plugin <code>pi.browser</code> provides Chrome and agent CDP (ADR 0170); Electron Main owns the guest <code>WebContentsView</code>, navigation and popup policy, permission denial, and bounds clamping.</li><li><strong>Review.</strong> Review snapshots and guarded rollback open only on explicit user action, never from a tool result (D451).</li><li><strong>Files.</strong> Project browsing is the bundled <code>pi.files</code> plugin over the public contributed-view and filesystem APIs.</li><li><strong>Transcript resources.</strong> File and URL artifacts stay session-scoped tabs.</li></ol><p>The interactive terminal is gone (ADR 0108); Agent Bash is an independent non-interactive tool.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Native surfaces keep their bounds rules and the renderer stays sandboxed.</li><li>Review and artifacts keep conversation ownership; browsing is a plugin.</li></ul><h2 id="alternatives-considered" tabindex="-1">Alternatives considered <a class="header-anchor" href="#alternatives-considered" aria-label="Permalink to &quot;Alternatives considered&quot;">​</a></h2><ul><li>Every surface as an agent tool: rejected; browsing and review would inherit agent permissions.</li><li>Private host capabilities for bundled plugins: rejected; it bypasses the public plugin boundary.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0019-work-panel-subsystems.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0019WorkPanelSubsystems = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0019WorkPanelSubsystems as default
};

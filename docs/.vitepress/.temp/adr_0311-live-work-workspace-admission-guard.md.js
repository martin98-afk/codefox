import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0311: Recheck Live Work workspace identity at Host admission","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0311-live-work-workspace-admission-guard.md","filePath":"adr/0311-live-work-workspace-admission-guard.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0311-live-work-workspace-admission-guard.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0311-recheck-live-work-workspace-identity-at-host-admission" tabindex="-1">ADR 0311: Recheck Live Work workspace identity at Host admission <a class="header-anchor" href="#adr-0311-recheck-live-work-workspace-identity-at-host-admission" aria-label="Permalink to &quot;ADR 0311: Recheck Live Work workspace identity at Host admission&quot;">​</a></h1><ul><li>Status: Implemented candidate</li><li>Date: 2026-09-29</li><li>Related: Live Voice Work Integration, ADR 0284</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Live Work binds a call to a local session and workspace in Electron Main, but that scope can go stale while a request is classified, and rechecking in Main still leaves a gap before the Host persists a message or admits a turn.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Add an optional <code>expectedWorkspaceIdentity</code> to the local AgentHost turn-start request, which AgentHost compares with the fresh identity from its session port before admission and rejects as <code>WORKSPACE_CHANGED</code> before any turn or queue entry exists; the value stays out of provider input, Renderer DTOs, RACP, and persistence, and non-Live callers omit it.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Live work is checked at its final local admission owner, and a workspace move during classification fails closed.</li><li>The start-turn contract gains one optional local field; no IPC or persisted format changes.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0311-live-work-workspace-admission-guard.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0311LiveWorkWorkspaceAdmissionGuard = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0311LiveWorkWorkspaceAdmissionGuard as default
};

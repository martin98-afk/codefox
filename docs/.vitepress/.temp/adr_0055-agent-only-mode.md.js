import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0055: Agent-only mode; Chat becomes an internal read-only profile","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0055-agent-only-mode.md","filePath":"adr/0055-agent-only-mode.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0055-agent-only-mode.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0055-agent-only-mode-chat-becomes-an-internal-read-only-profile" tabindex="-1">ADR 0055: Agent-only mode; Chat becomes an internal read-only profile <a class="header-anchor" href="#adr-0055-agent-only-mode-chat-becomes-an-internal-read-only-profile" aria-label="Permalink to &quot;ADR 0055: Agent-only mode; Chat becomes an internal read-only profile&quot;">​</a></h1><ul><li>Status: Superseded by ADR 0052 / ADR 0053, which reintroduced the mode concept as the Plan operating state</li><li>Date: 2026-08-05</li><li>Related: D003, D004, D115, D119, D185, D188, D189, D191</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Since D003/D004 a session carried an <code>agent</code> profile with the full coding surface or a <code>chat</code> profile with a read-only subset (<code>Read</code>, <code>Glob</code>, <code>Grep</code>) that host-core hard-denies past every permission mode (D115). <code>chat</code> was never a destination, yet the UI advertised it as a peer choice, and the profile could not simply be deleted because imported and older rows carry <code>mode</code> values the current UI does not produce.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p><code>agent</code> became the only exposed mode and <code>chat</code> was renamed <code>read-only</code> (<code>Mode = &quot;read-only&quot; | &quot;agent&quot;</code>), with a negative gate — <code>PermissionManager</code> denies when <code>mode != &quot;agent&quot;</code> and the tool is outside <code>read_only_mode_allows</code> — so a legacy <code>mode</code> fails closed rather than gaining Write, Edit, or Bash. Error codes became <code>BASH_DISABLED_IN_READ_ONLY</code> and <code>WRITE_DISABLED_IN_READ_ONLY</code>, and <code>chat</code> rows migrated to <code>agent</code> at open.</p><p>ADR 0052 / ADR 0053 supersede this record: the product again exposes an <code>Agent | Plan</code> selector, <code>chat</code> migrates to <code>plan</code> rather than <code>agent</code>, and the reasoning about a negative gate and about failing closed on an unknown <code>mode</code> value still holds.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0055-agent-only-mode.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0055AgentOnlyMode = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0055AgentOnlyMode as default
};

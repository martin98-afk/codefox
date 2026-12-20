import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: User MCP tools keep the normal approval path","description":"","frontmatter":{},"headers":[],"relativePath":"adr/mcp-tool-approval-risk.md","filePath":"adr/mcp-tool-approval-risk.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/mcp-tool-approval-risk.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-user-mcp-tools-keep-the-normal-approval-path" tabindex="-1">ADR: User MCP tools keep the normal approval path <a class="header-anchor" href="#adr-user-mcp-tools-keep-the-normal-approval-path" aria-label="Permalink to &quot;ADR: User MCP tools keep the normal approval path&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-10-03</li><li>Decision: D640</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>User-configured MCP servers expose tools under the <code>mcp_&lt;serverId&gt;_&lt;tool&gt;</code> namespace (ADR 0056), and <code>PermissionManager</code> classified every <code>mcp_</code> tool as <code>low</code> risk, which auto-allows in every mode, so under <code>ask</code> a server&#39;s tools could write files, reach the network, or run commands without an approval card. The user chose to launch the server, but its tool list comes from the server and can change between versions, and server-annotated risk is a claim by the party being gated.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Classify <code>mcp_</code> tools as <code>medium</code> risk, the same as a plugin tool without a valid declaration. Under <code>ask</code> and <code>accept-edits</code> each call shows the approval card with the reason &quot;MCP server tool requires approval&quot;, where allow-once covers one call and allow-session covers that exact tool name; <code>auto</code> runs without a card, Plan/Goal keep denying it, and server-declared risk or annotations are ignored. Dispatch over <code>plugins.execute</code>, read-only-mode handling, and the <code>mcp_</code> namespace are unchanged, with no host protocol, schema, or persistence change.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users see an approval card for MCP tool calls in <code>ask</code> and <code>accept-edits</code> until they grant the tool for the session.</li><li>A per-server or per-tool persistent allowlist, if wanted later, is a separate decision.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Trust server annotations: a server would be able to mark itself safe.</li><li>Use <code>high</code> risk: it adds friction without a different settlement path.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/mcp-tool-approval-risk.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const mcpToolApprovalRisk = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  mcpToolApprovalRisk as default
};

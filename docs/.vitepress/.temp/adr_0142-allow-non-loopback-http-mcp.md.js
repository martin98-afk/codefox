import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0142: Allow non-loopback HTTP MCP endpoints with explicit risk disclosure","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0142-allow-non-loopback-http-mcp.md","filePath":"adr/0142-allow-non-loopback-http-mcp.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0142-allow-non-loopback-http-mcp.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0142-allow-non-loopback-http-mcp-endpoints-with-explicit-risk-disclosure" tabindex="-1">ADR 0142: Allow non-loopback HTTP MCP endpoints with explicit risk disclosure <a class="header-anchor" href="#adr-0142-allow-non-loopback-http-mcp-endpoints-with-explicit-risk-disclosure" aria-label="Permalink to &quot;ADR 0142: Allow non-loopback HTTP MCP endpoints with explicit risk disclosure&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-01</li><li>Related: <a href="./0038-plugin-mcp-bridge">ADR 0038</a>, <a href="./0056-extension-activation-scope">ADR 0056</a>, Issue #25</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Self-hosted MCP servers often sit on a private LAN behind plain HTTP, and the MCP client already speaks streamable HTTP, yet validation rejected every non-loopback <code>http://</code> URL, including servers the user had deliberately configured. Removing that restriction must not remove the plugin permission or the egress boundary, because an HTTP endpoint observes credentials, tool arguments, and results without confidentiality or integrity.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li>User-owned and plugin-declared MCP servers accept absolute <code>http://</code> and <code>https://</code> URLs; unsupported schemes and malformed URLs stay invalid.</li><li>The user MCP editor warns that credentials and tool calls may be intercepted, and saving a user-owned endpoint is that user&#39;s consent.</li><li>A plugin-declared HTTP MCP server still requires <code>mcp.server.remote</code> and a host covered by <code>manifest.net.domains</code>, with the same warning in review surfaces.</li><li>The MCP HTTP client follows no redirect automatically, allows five hops, only HTTP(S) targets, and applies the endpoint policy to every hop.</li><li>Marketplace catalog and package download policy is unchanged; non-loopback HTTP package downloads stay refused.</li></ol><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>LAN-hosted MCP servers work without TLS termination.</li><li>The network allowlist stays authoritative for plugin egress, redirect targets included.</li><li>The host can disclose an unencrypted connection but cannot make it safe, so trusted network placement remains an operational requirement.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0142-allow-non-loopback-http-mcp.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0142AllowNonLoopbackHttpMcp = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0142AllowNonLoopbackHttpMcp as default
};

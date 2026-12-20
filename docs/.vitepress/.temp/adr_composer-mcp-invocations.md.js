import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Composer MCP Invocations","description":"","frontmatter":{},"headers":[],"relativePath":"adr/composer-mcp-invocations.md","filePath":"adr/composer-mcp-invocations.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/composer-mcp-invocations.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-composer-mcp-invocations" tabindex="-1">ADR: Composer MCP Invocations <a class="header-anchor" href="#adr-composer-mcp-invocations" aria-label="Permalink to &quot;ADR: Composer MCP Invocations&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-10-04</li><li>Related: #1377, ADR 0024, ADR 0219</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Explicit MCP selection belongs in the composer beside Skills and plugin commands, while tool discovery, argument selection, execution, and approval stay owned by the runtime and Host.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Catalog discovery refreshes enabled user MCP records through the runtime&#39;s existing bounded connection path, and the composer exposes ready servers with tools in the current project as <code>/mcp:&lt;URI-encoded-server-id&gt;</code> entries, appending <code>:&lt;URI-encoded-tool-name&gt;</code> for a single tool. Entries carry <code>kind: &quot;mcp&quot;</code>, <code>mcpServerId</code>, and an optional <code>mcpToolName</code>, existing command aliases keep precedence, selecting an entry inserts text without connecting or executing, and credentials and tool schemas stay out of the catalog.</p><p>Main revalidates the selection against the session project&#39;s catalog on prompt or steering submission, adds a short model-facing selection instruction, and forwards <code>mcpServerIds</code> and optional <code>mcpToolNames</code> through internal RPC. Server selection activates every mode-allowed tool of that server, tool selection activates only the requested tools after ownership and mode checks, and neither removes tools already active; an unavailable selection fails explicitly instead of becoming prompt text.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>The optional catalog and internal RPC fields reuse the existing execution path with no database, Plugin SDK, or Host protocol change.</li><li>Selection makes tools available without forcing execution, and Main rejects a selection with no task text or attachment before opening a turn.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Have the renderer drive the tool call: rejected; it would duplicate runtime argument selection and permission handling.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/composer-mcp-invocations.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const composerMcpInvocations = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  composerMcpInvocations as default
};

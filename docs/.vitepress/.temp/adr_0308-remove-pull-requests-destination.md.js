import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0308: Remove the Pull Requests Destination and Listing Tool","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0308-remove-pull-requests-destination.md","filePath":"adr/0308-remove-pull-requests-destination.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0308-remove-pull-requests-destination.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0308-remove-the-pull-requests-destination-and-listing-tool" tabindex="-1">ADR 0308: Remove the Pull Requests Destination and Listing Tool <a class="header-anchor" href="#adr-0308-remove-the-pull-requests-destination-and-listing-tool" aria-label="Permalink to &quot;ADR 0308: Remove the Pull Requests Destination and Listing Tool&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-27</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A Pull requests destination ran <code>gh pr list</code> in the active workspace and also exposed that listing as <code>pulls/list</code> in the local MCP control catalog, so the UI depended on GitHub CLI authentication in the Electron process. Removing only the page would have left an undocumented, otherwise unused GitHub capability in the MCP surface.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Remove the Pull requests route, its global-search entry and page copy, the <code>gh</code>-backed IPC handler, the <code>pulls/list</code> MCP catalog entry, the shared PR summary type, and their tests, while keeping the general MCP control plane, GitHub references in development workflows, and generic plugin view icons.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users can no longer open a PR destination or call <code>pulls/list</code> through the MCP control catalog, so existing local clients must stop relying on it.</li><li>No data migration is needed because PR summaries were fetched on demand.</li><li>User-directed GitHub work through other Agent tools, a terminal, or a browser is unaffected.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0308-remove-pull-requests-destination.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0308RemovePullRequestsDestination = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0308RemovePullRequestsDestination as default
};

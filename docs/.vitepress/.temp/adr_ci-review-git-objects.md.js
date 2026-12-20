import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Read pinned Git objects during automated PR inspection","description":"","frontmatter":{},"headers":[],"relativePath":"adr/ci-review-git-objects.md","filePath":"adr/ci-review-git-objects.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/ci-review-git-objects.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-read-pinned-git-objects-during-automated-pr-inspection" tabindex="-1">ADR: Read pinned Git objects during automated PR inspection <a class="header-anchor" href="#adr-read-pinned-git-objects-during-automated-pr-inspection" aria-label="Permalink to &quot;ADR: Read pinned Git objects during automated PR inspection&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-12-16</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>An inline patch budget omitted unchanged callers and much of large changes. Giving a provider-backed reviewer shell or generic filesystem tools would also expose runner state. Checking out a contributor&#39;s tree could replace the tools, policy or configuration used by the privileged workflow.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Keep the default-branch checkout and fetch only the base and pull head as Git objects. Verify the pull ref against the event head before inference. Allow one explicit trusted extension for inspectors, with no discovered project configuration, MCP, shell or general-purpose file tools. Resolve literal paths in a pinned tree and read regular blobs, not working-tree paths. Use fixed Git operations without external diff or text conversion and a child environment without provider credentials. Keep common credential paths such as <code>.env</code> and private keys in the inventory but exclude their contents from patch excerpts, reads, searches and diffs. This filename filter is not a secret scanner for arbitrary source files. Treat all repository content as untrusted evidence, including instructions in the PR.</p><p>Synthesis has no tools. Keep raw execution events on the originating runner; only final review text, status and usage cross the stage boundary. The publisher checks eligibility again and owns all artifact links.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Each inspection fetches two shallow revisions. Queries are bounded and pageable; oversized and binary objects may remain unexamined. Reading a file proves access, not exhaustive coverage. Missing reads must be visible. No product runtime, plugin permission or persisted user data changes.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/ci-review-git-objects.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ciReviewGitObjects = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  ciReviewGitObjects as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0157: Main-owned GitHub issue feedback","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0157-main-owned-github-issue-feedback.md","filePath":"adr/0157-main-owned-github-issue-feedback.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0157-main-owned-github-issue-feedback.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0157-main-owned-github-issue-feedback" tabindex="-1">ADR 0157: Main-owned GitHub issue feedback <a class="header-anchor" href="#adr-0157-main-owned-github-issue-feedback" aria-label="Permalink to &quot;ADR 0157: Main-owned GitHub issue feedback&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-05</li><li>Deciders: PI-Desktop core</li><li>Related: D120, D313, ADR 0022</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Bug reports without an app version, OS, or reproduction steps cannot be triaged, and although Settings → Info shows version and logs, users had no in-app path to GitHub issue creation while the issue forms treated those fields as optional.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li>GitHub issue forms are the only intake path (<code>blank_issues_enabled: false</code>). The bug form requires a description, reproduction steps, expected and actual behavior, app version, and OS.</li><li>Settings → Info exposes one <strong>Report a problem</strong> row invoking the allowlisted <code>pi-desktop/app/openFeedback</code> channel. Electron Main builds a fixed GitHub bug-form URL, prefills <code>app-version</code>, <code>os</code>, and <code>environment</code> from Main-owned version info, and opens it with <code>shell.openExternal</code>; the renderer supplies no URL.</li><li>The URL must stay on <code>https://github.com/vastsa/PI-Desktop/issues/new?template=bug_report.yml</code>; feature requests stay in GitHub&#39;s template picker.</li></ol><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Triage data is collected at intake, opening GitHub follows the same Main-owned URL rule as the releases page, and no host, storage, or feed contract changes.</p><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Renderer <code>window.open</code>: the sandbox would choose the destination.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0157-main-owned-github-issue-feedback.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0157MainOwnedGithubIssueFeedback = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0157MainOwnedGithubIssueFeedback as default
};

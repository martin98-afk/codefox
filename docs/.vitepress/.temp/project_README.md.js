import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Project Records","description":"","frontmatter":{},"headers":[],"relativePath":"project/README.md","filePath":"project/README.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "project/README.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="project-records" tabindex="-1">Project Records <a class="header-anchor" href="#project-records" aria-label="Permalink to &quot;Project Records&quot;">​</a></h1><p>Historical planning and verification records that specs, ADRs, scripts, or tests still cite. Current status lives in the changelog and GitHub Issues. Retired records remain available in git history.</p><ul><li>Historical project board (archived; last refreshed 2026-08-11 for the 0.5.x line): <a href="./BOARD"><code>BOARD.md</code></a></li><li>Plan implementation plan: <a href="./plan-mode-implementation-plan"><code>plan-mode-implementation-plan.md</code></a></li><li>Pi runtime adoption: <a href="./pi-0991-adoption">0.99.1</a> · <a href="./pi-130-adoption">1.3.0</a> · <a href="./pi-140-adoption">1.4.0</a> · <a href="./pi-150-adoption">1.5.0</a> · <a href="./pi-152-adoption">1.5.2</a> · <a href="./pi-180-adoption">1.8.0</a></li><li><a href="./pi-coding-agent-design-review">Pi coding agent design review</a></li><li><a href="./hosted-search-contract-verification">Hosted search contract verification</a></li><li><a href="./windows-native-snap-replay">Windows native snap replay</a> and its evidence under <code>windows-native-snap-evidence/</code></li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("project/README.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const README = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  README as default
};

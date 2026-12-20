import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"StepFun Plan","description":"","frontmatter":{},"headers":[],"relativePath":"guide/stepfun.md","filePath":"guide/stepfun.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "guide/stepfun.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="stepfun-plan" tabindex="-1">StepFun Plan <a class="header-anchor" href="#stepfun-plan" aria-label="Permalink to &quot;StepFun Plan&quot;">​</a></h1><h2 id="connect-the-subscription-endpoint" tabindex="-1">Connect the subscription endpoint <a class="header-anchor" href="#connect-the-subscription-endpoint" aria-label="Permalink to &quot;Connect the subscription endpoint&quot;">​</a></h2><ol><li>Open <strong>Settings → Model configuration → Add AI service</strong>.</li><li>Select <strong>StepFun Plan</strong> and enter the API key for that subscription.</li><li>Fetch the model list, select <code>step-5-preview</code>, and save.</li></ol><p>The preset uses <code>https://api.stepfun.com/step_plan/v1</code> with <strong>Anthropic Messages</strong>. The runtime sends requests to <code>/step_plan/v1/messages</code>; it does not send subscription requests to the ordinary <code>/v1/messages</code> endpoint or append a second <code>/v1</code> segment. This deployment publishes its model list to <code>Authorization: Bearer</code> rather than the Anthropic <code>x-api-key</code>, so fetching the model list and testing the connection both authenticate with your API key as a Bearer token. The API format remains editable in Advanced.</p><p>Model availability still comes from the endpoint. If model discovery is unavailable, add the exact model ID manually. Published limits, input modalities, and thinking levels come from the bundled first-party models.dev record; explicit model settings remain authoritative.</p><p>The ordinary StepFun API remains available through a custom endpoint. Existing saved services are not rewritten when this preset is added.</p><p>See the <a href="https://platform.stepfun.com/docs/zh/step-plan/integrations/reasoning-api" target="_blank" rel="noreferrer">official Step Plan API integration guide</a>.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("guide/stepfun.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const stepfun = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  stepfun as default
};

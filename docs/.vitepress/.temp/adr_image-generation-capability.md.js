import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Image generation as a configured Agent capability","description":"","frontmatter":{},"headers":[],"relativePath":"adr/image-generation-capability.md","filePath":"adr/image-generation-capability.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/image-generation-capability.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-image-generation-as-a-configured-agent-capability" tabindex="-1">ADR: Image generation as a configured Agent capability <a class="header-anchor" href="#adr-image-generation-as-a-configured-agent-capability" aria-label="Permalink to &quot;ADR: Image generation as a configured Agent capability&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-21</li><li>Related: ADR 0101, ADR 0172, ADR 0281; <a href="./../spec/03-runtime/21-image-generation">image generation spec</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The desktop understands image input and previews but has no image production path. Users need one selectable image model, conversational generation and editing, and batches without changing their default chat model, which a Skill alone cannot execute and pure image endpoints cannot serve as chat adapters.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Keep a separate optional settings binding referencing existing provider credentials, exposing one Agent tool plus a bundled, lazily loaded imagegen skill, with an independent OpenAI Images adapter and batch scheduler in agent-runtime while the desktop service coordinates host-owned settings, credentials, contained source files, and saved output. Because the local-tool shortcut performs no host permission check, this billable tool obtains host-core authorization through <code>tools.execute</code> before invoking the local service, so host-core never performs the HTTP call, and local tools gain an abort signal for cancellation, timeout, and process loss.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Optional settings preserve stored data and conversation defaults, with no schema migration, plugin API change, or direct renderer credential access.</li><li>Partial results stay useful and nothing retries automatically, avoiding duplicate paid work, and headless hosts without the image runner do nothing.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>An independent image workspace: rejected; it would duplicate conversation and history ownership.</li><li>A shell or API-only skill: rejected; it would bypass model settings and require scripts to handle credentials, files, and retries.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/image-generation-capability.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const imageGenerationCapability = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  imageGenerationCapability as default
};

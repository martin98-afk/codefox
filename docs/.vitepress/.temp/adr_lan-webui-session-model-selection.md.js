import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Paired LAN WebUI devices can select a session model","description":"","frontmatter":{},"headers":[],"relativePath":"adr/lan-webui-session-model-selection.md","filePath":"adr/lan-webui-session-model-selection.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/lan-webui-session-model-selection.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-paired-lan-webui-devices-can-select-a-session-model" tabindex="-1">ADR: Paired LAN WebUI devices can select a session model <a class="header-anchor" href="#adr-paired-lan-webui-devices-can-select-a-session-model" aria-label="Permalink to &quot;ADR: Paired LAN WebUI devices can select a session model&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-11-27</li><li>Related: <a href="./lan-webui-code-pairing">LAN WebUI pairing</a>, <a href="./../spec/01-product/03-lan-webui-mvp">LAN WebUI MVP</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A person continuing work on the phone needs to choose a model before sending. Sending provider configuration to the browser would expose details unrelated to that choice. A per-message override would also make the two clients disagree about which model the conversation uses next.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Expose a scoped list and a model-only mutation for an idle, ordinary local Agent session. Use Desktop&#39;s saved Composer bindings and local cached model metadata; the browser receives only provider/model IDs and display labels, and cannot initiate provider discovery. Validate the selection against the same catalog on write. Keep configuration at the Host through <code>session.configure</code>; a compare-before-write guard rejects a concurrently moved, reconfigured, or repurposed session. Mode, reasoning, permissions and global settings are not part of the browser request.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Both clients see the saved binding and use it for the next turn. The phone cannot configure providers, start privileged work, or change running/queued sessions through the picker. Pairing, the WebUI permission ceiling and storage ownership are unchanged. The browser endpoints and Host guard are additive; existing sessions and provider records need no migration.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/lan-webui-session-model-selection.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const lanWebuiSessionModelSelection = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  lanWebuiSessionModelSelection as default
};

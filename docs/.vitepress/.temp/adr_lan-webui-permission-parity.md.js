import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Apply Desktop tool permissions to paired LAN turns","description":"","frontmatter":{},"headers":[],"relativePath":"adr/lan-webui-permission-parity.md","filePath":"adr/lan-webui-permission-parity.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/lan-webui-permission-parity.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-apply-desktop-tool-permissions-to-paired-lan-turns" tabindex="-1">ADR: Apply Desktop tool permissions to paired LAN turns <a class="header-anchor" href="#adr-apply-desktop-tool-permissions-to-paired-lan-turns" aria-label="Permalink to &quot;ADR: Apply Desktop tool permissions to paired LAN turns&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-12-02</li><li>Related: <a href="./../spec/01-product/03-lan-webui-mvp">LAN WebUI</a>, <a href="./lan-webui-tool-approvals">LAN tool approvals</a>, <a href="./turn-permission-ceiling">Turn permission ceiling</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>The paired browser always started its turns with an Ask ceiling. Desktop&#39;s Auto mode could run the same work without a prompt, and a paired device needed a second Settings action to decide the requests it raised.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The authenticated LAN WebUI edge marks eligible local Agent turns in process. Agent Host sends an <code>auto</code> ceiling for those turns. Host-core records it and applies the live Desktop tool and delegation policy, including the inherited default. A durable ceiling keeps the verification and automatic continuation guard in force. RACP keeps its own principal-based policy.</p><p>Pairing enables one-time approvals for the device&#39;s own eligible requests. Keep the per-device switch on Desktop and preserve saved <code>false</code> values. The pairing dialog discloses the permission mode and approval scope.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Auto can run paired-browser work on a trusted LAN. Ask and Accept Edits use the same tool policy as Desktop. The first valid decision for a pending request still wins. Earlier queue entries retain their recorded ceiling. Pairings with no saved preference adopt the default without pairing again.</p><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><p>Treating the browser as a Desktop owner would remove the durable turn safeguards. A separate LAN mode would create a second permission setting for the same conversation. Both would complicate the paired-device model.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/lan-webui-permission-parity.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const lanWebuiPermissionParity = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  lanWebuiPermissionParity as default
};

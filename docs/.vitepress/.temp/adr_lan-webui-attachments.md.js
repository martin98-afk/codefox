import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Send LAN browser attachments with the chat turn","description":"","frontmatter":{},"headers":[],"relativePath":"adr/lan-webui-attachments.md","filePath":"adr/lan-webui-attachments.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/lan-webui-attachments.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-send-lan-browser-attachments-with-the-chat-turn" tabindex="-1">ADR: Send LAN browser attachments with the chat turn <a class="header-anchor" href="#adr-send-lan-browser-attachments-with-the-chat-turn" aria-label="Permalink to &quot;ADR: Send LAN browser attachments with the chat turn&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-11-29</li><li>Related: <a href="./../spec/01-product/03-lan-webui-mvp">LAN WebUI</a>, <a href="./0101-model-aware-image-attachments">Model-aware image transport</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>People continuing a chat from another device cannot insert its local files as Desktop references. Accepting a browser-supplied Desktop path would change the filesystem authority of a paired client. Reserving independent upload slots would also require another identity and orphan lifecycle for unsent drafts.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Keep the files in the browser until the user sends the turn. Accept bounded multipart uploads at the existing authenticated turn endpoint, distinct from ordinary JSON messages. Main revalidates the paired device and eligible local session and snapshots the supplied bytes into a private generated directory in that session&#39;s existing scratch root, never into a project directory. It passes only Main-owned attachment metadata to normal Agent Host admission. Validate raster headers rather than trusting browser MIME; the existing Desktop preparer applies image capability and size policy.</p><p>The network surface provides no path input, download, or file-management API. Browser transcript and queue projections contain attachment names and sizes, not bytes or paths. No changes to the permission ceiling, RACP, or the Host storage schema are required.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><p>Selecting or removing draft files creates nothing on Desktop. The ordinary queue and transcript use the same attachment contract as local sends. A known pre-admission failure discards its batch; an admitted or uncertain batch uses the normal session scratch lifecycle. A full browser reload loses unsent selections. Large or unsupported image formats can be attached as ordinary files without trying to render them in the page.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/lan-webui-attachments.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const lanWebuiAttachments = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  lanWebuiAttachments as default
};

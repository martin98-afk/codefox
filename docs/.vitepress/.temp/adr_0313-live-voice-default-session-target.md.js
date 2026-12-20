import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0313: Default Live Work to the Current Composer Session","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0313-live-voice-default-session-target.md","filePath":"adr/0313-live-voice-default-session-target.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0313-live-voice-default-session-target.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0313-default-live-work-to-the-current-composer-session" tabindex="-1">ADR 0313: Default Live Work to the Current Composer Session <a class="header-anchor" href="#adr-0313-default-live-work-to-the-current-composer-session" aria-label="Permalink to &quot;ADR 0313: Default Live Work to the Current Composer Session&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-30</li><li>Related: Live Voice Work Session Integration, ADR 0311</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Live Voice must be useful from the current Composer without asking the user to opt into work requests or pick a session before speaking. The target may be a Desktop, Native Pi, or Remote session and can change by voice during a call, without expanding the voice provider&#39;s authority or bypassing the target backend&#39;s policies.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>When Composer has an active session it becomes the initial work target; with none, the call starts unbound and voice can list and select one. A renderer-provided session id is only a hint: Electron Main resolves it against the fresh combined session catalog and fails closed when it is missing or ambiguous, and voice selection travels as call-scoped opaque references, so provider payloads never choose raw session ids, paths, modes, or permissions. There is no per-call work-access toggle, because candidates still pass through the selected backend&#39;s identity, admission, authorization, permission, and approval paths. A target switch applies only to later requests, and bounded history sharing stays a separate, unchecked consent that grants no execution authority.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Composer starts are predictable, and an empty target never makes Main guess.</li><li>Permission and approval behavior remains owned by the Desktop, Native Pi, and Remote backends; Live Voice exposes no arbitrary IPC or tools.</li><li>Context privacy stays independent of execution authorization.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0313-live-voice-default-session-target.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0313LiveVoiceDefaultSessionTarget = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0313LiveVoiceDefaultSessionTarget as default
};

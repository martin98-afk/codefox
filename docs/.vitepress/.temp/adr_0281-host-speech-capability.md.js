import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0281: Host speech capability","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0281-host-speech-capability.md","filePath":"adr/0281-host-speech-capability.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0281-host-speech-capability.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0281-host-speech-capability" tabindex="-1">ADR 0281: Host speech capability <a class="header-anchor" href="#adr-0281-host-speech-capability" aria-label="Permalink to &quot;ADR 0281: Host speech capability&quot;">​</a></h1><ul><li>Status: Accepted for implementation (amended by <a href="./0291-remove-speech-settings-ui">ADR 0291</a>)</li><li>Date: 2026-09-17</li><li>Related: <a href="./0257-plugin-real-time-capabilities">ADR 0257</a> · <a href="./../spec/03-runtime/20-speech">03-runtime/20-speech</a></li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Chat, image generation, transcription, and speech synthesis are different jobs, yet <code>@earendil-works/pi-ai</code> has no TTS/ASR surface and Whisper or MIMO TTS must not appear in the chat model picker.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li>The host owns a speech capability independent of chat: <code>transcribe(audio) → text</code> and <code>synthesize(text) → audio</code>.</li><li>Bindings live on optional <code>AppSettings.speech</code> with no schema bump, each role naming a provider, a model id, and an open protocol id.</li><li>Built-in protocols are <code>openai_audio</code> (<code>/audio/transcriptions</code>, <code>/audio/speech</code>) and <code>openai_chat_audio</code>, which uses the chat completions <code>audio</code> field for MIMO <code>mimo-v2.5-tts</code>; a new vendor adds an adapter, not an IPC channel.</li><li>Plugins may register a protocol with <code>pi.speech.registerAdapter</code> under <code>speech.adapter.register</code>, while the host executes the HTTP plan and built-in ids stay reserved.</li><li>The v1 entry is the host API only — <code>speech/*</code> IPC and plugin adapters — with no Settings card or Composer control, since ADR 0291 withdrew both.</li></ol><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>An unconfigured role fails <code>SPEECH_NOT_CONFIGURED</code>, and deleting the bound provider makes the binding fail <code>NOT_FOUND</code>.</li><li>Unloading a plugin drops its protocols.</li><li>Audio bytes never enter the renderer.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0281-host-speech-capability.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0281HostSpeechCapability = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0281HostSpeechCapability as default
};

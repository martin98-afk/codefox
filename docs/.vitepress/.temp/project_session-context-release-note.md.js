import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"Session context — release note","description":"","frontmatter":{},"headers":[],"relativePath":"project/session-context-release-note.md","filePath":"project/session-context-release-note.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "project/session-context-release-note.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="session-context-—-release-note" tabindex="-1">Session context — release note <a class="header-anchor" href="#session-context-—-release-note" aria-label="Permalink to &quot;Session context — release note&quot;">​</a></h1><p>The upper-right card shows the active local checkout, recorded changes and Task delegations without moving the conversation. There is no open-on-entry setting; toggle it from the toolbar or with <code>Mod+Alt+B</code> (<code>toggleSessionContext</code>). Reopening the card reuses the previous snapshot, and a bounded per-session cache avoids blank flashes while keeping plugin actions disabled until a fresh host read confirms them. History lists keep only the short hash and subject; open a commit for its full details and diff.</p><p>The card stays open until you use its Collapse chevron, toolbar toggle, shortcut, or open a Work panel view when the main pane is narrower than 860px. Drag its leading edge (or use arrow keys) to resize between 260px and 520px, and double-click the handle to reset to automatic sizing. <strong>Current session changes → All</strong> opens the right-side Review tab directly; selecting a file opens its recorded changes. <strong>Subagents → All</strong> shows the total, counts by status, and each task&#39;s status and recorded model. Select a task to read its transcript.</p><p>Open an existing checkout file in File Manager. The bundled File Manager and Browser can prepare their interfaces after startup without opening a file or a web page.</p><p>Session Orchestrator can supply data-only groups and a one-level worker hierarchy. In Recent and Projects, a creator and its workers use one of the ten initial slots. Turning the plugin off restores ordinary rows without removing any sessions or native context.</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("project/session-context-release-note.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const sessionContextReleaseNote = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  sessionContextReleaseNote as default
};

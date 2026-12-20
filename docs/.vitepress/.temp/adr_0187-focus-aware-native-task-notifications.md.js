import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0187: Focus-Aware Native Task Notifications","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0187-focus-aware-native-task-notifications.md","filePath":"adr/0187-focus-aware-native-task-notifications.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0187-focus-aware-native-task-notifications.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0187-focus-aware-native-task-notifications" tabindex="-1">ADR 0187: Focus-Aware Native Task Notifications <a class="header-anchor" href="#adr-0187-focus-aware-native-task-notifications" aria-label="Permalink to &quot;ADR 0187: Focus-Aware Native Task Notifications&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-08</li><li>Related: D117, D350, ADR 0107, E2E-065, E2E-065a</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>Durable task completion rows exist for a focused background session, but one native notification request was shared with interactive ask, permission, and plan prompts, so suppressing by current session showed a banner while another session was focused.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The Electron-only native notification request carries an explicit <code>kind</code> of <code>task</code> or <code>interactive</code>. A task completion never appears natively while the main window is visible and focused, whichever session is selected, and stays eligible when hidden, minimized, or unfocused; interactive prompts suppress only in the exact visible focused session. Durable task insertion is unchanged, and plugin-native notifications keep their permission-gated path.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Focused-background completions produce the inbox row without a duplicate banner.</li><li>Callers without a <code>kind</code> fail closed to the task behavior.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Relax the shared focus gate for all calls: hides actionable prompts.</li><li>Add a second native IPC channel: <code>kind</code> keeps shared validation and activation.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0187-focus-aware-native-task-notifications.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0187FocusAwareNativeTaskNotifications = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0187FocusAwareNativeTaskNotifications as default
};

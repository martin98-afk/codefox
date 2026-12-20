import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0107: Make current-session task notification suppression atomic","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0107-atomic-viewing-context-for-task-notifications.md","filePath":"adr/0107-atomic-viewing-context-for-task-notifications.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0107-atomic-viewing-context-for-task-notifications.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0107-make-current-session-task-notification-suppression-atomic" tabindex="-1">ADR 0107: Make current-session task notification suppression atomic <a class="header-anchor" href="#adr-0107-make-current-session-task-notification-suppression-atomic" aria-label="Permalink to &quot;ADR 0107: Make current-session task notification suppression atomic&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-20</li><li>Related: D117, D135, E2E-064, E2E-065</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A finished task has two renderer-visible effects: the transcript receives an agent lifecycle event, and Electron may receive a durable notification from <code>session.endTurn</code>. The renderer treated every <code>agent_end</code> or terminal <code>error</code> as a new unread sidebar outcome even when the focused chat already showed the result, and the active viewing hint arrived through an asynchronous React effect that a fast turn could outrun.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Unread <code>task.completed</code> and <code>task.failed</code> notification records are the sole source of terminal sidebar marks; lifecycle events keep driving run state, transcript updates, and the in-chat result card but never create an unread outcome alone. Renderer-originated <code>agent/prompt</code> requests carry an optional <code>viewingSessionId</code> snapshot that Electron validates as an exact match and installs before asynchronous turn setup, and a missing, null, or mismatched snapshot clears the hint and fails safe to notifying. The existing viewing-context IPC and Main-owned visibility and focus gate stay: suppression applies only to the exact finishing session in a visible, focused window.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>A focused user who stays in the conversation sees the completion without a duplicate sidebar mark, inbox row, or native notification.</li><li>Background, hidden, and unfocused sessions keep durable and native notices, and older callers that omit the field fail safe.</li><li>Sidebar outcome state now matches the inbox and its read lifecycle.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0107-atomic-viewing-context-for-task-notifications.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0107AtomicViewingContextForTaskNotifications = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0107AtomicViewingContextForTaskNotifications as default
};

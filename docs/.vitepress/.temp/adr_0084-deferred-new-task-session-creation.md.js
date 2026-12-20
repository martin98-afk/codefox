import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0084: Defer new-task session creation until the first message","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0084-deferred-new-task-session-creation.md","filePath":"adr/0084-deferred-new-task-session-creation.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0084-deferred-new-task-session-creation.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0084-defer-new-task-session-creation-until-the-first-message" tabindex="-1">ADR 0084: Defer new-task session creation until the first message <a class="header-anchor" href="#adr-0084-defer-new-task-session-creation-until-the-first-message" aria-label="Permalink to &quot;ADR 0084: Defer new-task session creation until the first message&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-08-14</li><li>Related: D088, D093, D220</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>New Task created a session immediately, so sidebar history gained a default-titled <code>新建任务</code> / &quot;New task&quot; row even when nothing was typed. The reuse rule (D088/D093) kept at most one empty draft per project or temporary scope, but that row was visible at once and the draft also persisted in the host database.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>New Task opens an unpersisted draft instead of creating a session: <code>newSession()</code> resets the renderer to the home empty state, keeping the requested project scope, leaving <code>activeSessionId</code> unset, and no longer calling <code>session.create</code> or reusing a legacy empty draft. The first message, or a pasted file, materializes the draft through a shared <code>materializeDraftSession</code> helper that applies retained toolbar configuration from a <code>draftConfiguration</code> store slice before committing the same navigation and run state the eager path used. The sidebar history filter drops sessions whose title is still a default untitled value, hiding legacy empty drafts as defense in depth.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>History only records tasks that carry input, and no new empty sessions accumulate in the host database.</li><li>Only the renderer store, Composer, and Sidebar change; host RPC and the storage schema are untouched, so older renderers stay compatible.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Hide empty drafts but keep eager creation: leaves invisible sessions on disk.</li><li>Create the session on the first keystroke: still creates rows for unsent text.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0084-deferred-new-task-session-creation.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0084DeferredNewTaskSessionCreation = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0084DeferredNewTaskSessionCreation as default
};

import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0154: Reveal the New Task empty destination before host IO","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0154-reveal-new-task-empty-destination.md","filePath":"adr/0154-reveal-new-task-empty-destination.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0154-reveal-new-task-empty-destination.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0154-reveal-the-new-task-empty-destination-before-host-io" tabindex="-1">ADR 0154: Reveal the New Task empty destination before host IO <a class="header-anchor" href="#adr-0154-reveal-the-new-task-empty-destination-before-host-io" aria-label="Permalink to &quot;ADR 0154: Reveal the New Task empty destination before host IO&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-05</li><li>Related: D252, D305, ADR 0113, ADR 0137, E2E-011a, E2E-011d, E2E-011g</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0113 made New Task persist a durable empty session or reuse the group&#39;s latest empty row, and the renderer awaited <code>session.list</code>, <code>session.create</code>, another <code>session.list</code>, and <code>session.get</code> before changing the transcript. The previous conversation therefore stayed on screen: the cold-switch rule of ADR 0137 fits opening an existing session but read as a dead click for a new empty destination.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>Creating a session clears the previous transcript and retained panes synchronously before <code>session.create</code>, so the empty home composer is the destination on the first frame, and reusing an empty slot commits an empty transcript without waiting for <code>session.get</code>. New Task decides reuse from the in-memory session list plus renderer signals (<code>runningSessions</code>, live or cached rows, submitted drafts), while host <code>messageCount</code> stays the durable empty predicate. The summary returned by <code>session.create</code> is inserted into the sidebar list and no follow-up list or get runs for a new empty session. One in-flight create is shared per group, so Send and paste await the same promise. Protocol, storage, and host RPC are unchanged.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>New Task no longer leaves the previous conversation on screen, and rapid clicks or a first-message race stay serialized per group.</li><li>An empty reuse still revalidates through <code>selectSession</code> once the empty pane is visible; D305 amends D252&#39;s refresh-then-select timing, not the reuse rule.</li><li>The change is renderer-side only: <code>session.create</code> still owns the durable id.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0154-reveal-new-task-empty-destination.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0154RevealNewTaskEmptyDestination = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0154RevealNewTaskEmptyDestination as default
};

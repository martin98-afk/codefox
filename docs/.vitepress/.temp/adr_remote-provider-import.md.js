import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR: Explicit provider import into a running remote Host","description":"","frontmatter":{},"headers":[],"relativePath":"adr/remote-provider-import.md","filePath":"adr/remote-provider-import.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/remote-provider-import.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-explicit-provider-import-into-a-running-remote-host" tabindex="-1">ADR: Explicit provider import into a running remote Host <a class="header-anchor" href="#adr-explicit-provider-import-into-a-running-remote-host" aria-label="Permalink to &quot;ADR: Explicit provider import into a running remote Host&quot;">​</a></h1><ul><li>Status: Accepted for the experimental SSH MVP</li><li>Refines: ADR 0292, ADR 0293; remote architecture §5.2 and security §3.5</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>A fresh SSH Host cannot chat until it has a usable provider and model, RACP must not become a credential relay, and starting a second host-core to import configuration would violate the single-writer lifecycle.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><p>The user selects eligible providers and confirms credential copying in Settings; Main reads only those secrets, validates a versioned bounded payload, and writes it to an explicit SSH command&#39;s stdin. <code>pi-host provider-import</code> forwards the payload to the running Host over an owner-only Unix socket that accepts only provider import and uses the Host&#39;s existing Rust RPC connection instead of being a general-purpose tunnel. Permissions, a process ownership lock, connection and request limits, and deadlines bound the channel, and a private digest receipt journal makes identical retries idempotent without storing raw credentials.</p><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>No database schema, AgentEvent, or RACP operation changes, and existing remote rows are never overwritten.</li><li>Import requires a running same-version Host and a Unix SSH target, and OAuth, local CLI providers, and local-only endpoints are not portable.</li><li>Uncertain creation is reported for operator diagnosis rather than retried silently.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Sending secrets through RACP: rejected; it expands the network credential boundary.</li><li>A standalone database importer: rejected; it introduces a second writer.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/remote-provider-import.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const remoteProviderImport = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  remoteProviderImport as default
};

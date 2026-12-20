import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"ADR 0173: Plugin-owned token usage dashboard","description":"","frontmatter":{},"headers":[],"relativePath":"adr/0173-plugin-owned-token-usage-dashboard.md","filePath":"adr/0173-plugin-owned-token-usage-dashboard.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "adr/0173-plugin-owned-token-usage-dashboard.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="adr-0173-plugin-owned-token-usage-dashboard" tabindex="-1">ADR 0173: Plugin-owned token usage dashboard <a class="header-anchor" href="#adr-0173-plugin-owned-token-usage-dashboard" aria-label="Permalink to &quot;ADR 0173: Plugin-owned token usage dashboard&quot;">​</a></h1><ul><li>Status: Accepted</li><li>Date: 2026-09-07</li><li>Related: D002, D103, D331, D335, ADR 0171</li></ul><h2 id="context" tabindex="-1">Context <a class="header-anchor" href="#context" aria-label="Permalink to &quot;Context&quot;">​</a></h2><p>ADR 0171 added host-owned completed-turn token history and a Settings → Usage destination, but the marketplace plugin <code>pi.token-insights</code> already ships a local dashboard across PI-Desktop, Claude Code, Codex, and OpenCode, so keeping both duplicated a weaker PI-Desktop-only matrix inside Preferences.</p><h2 id="decision" tabindex="-1">Decision <a class="header-anchor" href="#decision" aria-label="Permalink to &quot;Decision&quot;">​</a></h2><ol><li>Settings has no Usage destination: Preferences is General, AI, and Shortcuts, and search does not index a usage tab.</li><li><code>pi.token-insights</code> is the user-facing dashboard, and command palette keywords (<code>usage</code>, <code>tokens</code>, <code>用量</code>) open that plugin.</li><li>Host persistence stays: Electron still sums parent <code>message_end</code> usages plus <code>turn_end.subagentUsage</code> into <code>session.endTurn.usage</code>, and <code>stats.getTokenUsageHistory</code> remains an additive host RPC / IPC for local rollups, not a Settings page.</li><li>The plugin may fold host completed-turn remainders into its fact cube where they exceed transcript assistant <code>meta.usage</code>, so subagent spend is visible without double-counting; it never rewrites <code>message.usage</code>.</li></ol><h2 id="consequences" tabindex="-1">Consequences <a class="header-anchor" href="#consequences" aria-label="Permalink to &quot;Consequences&quot;">​</a></h2><ul><li>Users who want a heatmap install or open Token Insights.</li><li>Historical turns may still be zero in the host RPC; the plugin&#39;s JSONL scan backfills those days.</li></ul><h2 id="alternatives" tabindex="-1">Alternatives <a class="header-anchor" href="#alternatives" aria-label="Permalink to &quot;Alternatives&quot;">​</a></h2><ul><li>Keep Settings → Usage beside the plugin: duplicates the IA.</li><li>Delete host turn persistence: loses D331 accounting.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("adr/0173-plugin-owned-token-usage-dashboard.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _0173PluginOwnedTokenUsageDashboard = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _0173PluginOwnedTokenUsageDashboard as default
};

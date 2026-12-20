import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"定时任务","description":"配置本地周期任务并查看运行结果。","frontmatter":{"title":"定时任务","description":"配置本地周期任务并查看运行结果。"},"headers":[],"relativePath":"zh-CN/guide/automations.md","filePath":"zh-CN/guide/automations.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "zh-CN/guide/automations.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="定时任务" tabindex="-1">定时任务 <a class="header-anchor" href="#定时任务" aria-label="Permalink to &quot;定时任务&quot;">​</a></h1><p>点击侧边栏的「定时任务」，或按 Ctrl/Cmd+K 搜索。「设置 → 外观 → 侧边栏模块 → 定时任务」只控制这两个入口，不会停止调度或删除运行记录。如果旧版关闭了全局定时任务开关，升级后已启用的任务将恢复调度。不想自动运行的任务请逐个暂停。</p><p>创建任务时填写名称、 提示词和周期：每小时按 1 小时间隔循环，无需选择时间；每天选择上午（09:00）、下午（14:00）、晚上（19:00）或夜间（22:00）， 界面不直接编辑时、分； 每周在星期下拉面板中选择周一至周日，可多选，再次点击可取消选择。 右侧标记显示已选项，至少选择一天；不提供工作日或每天等快捷组合。 每小时任务保存或启用后，首次等待 1 小时；重启应用后重新计时。 选择「手动」则仅在点击「立即运行」时执行。</p><p>新任务保留「手动」默认值，明确选择周期后才启用自动执行。</p><p>每天、每周按电脑本地时区执行。可在任务表单中选择项目、权限和模型；这些值只保存到当前 任务，修改其他任务或应用默认值不会串联影响它。全自动可以不经询问执行受限操作，只应用于可信任务。</p><p>请保持 PI-Desktop 运行。退出后不会继续执行，重启不补跑错过的时段，同一任务 不会重叠运行。「暂停」只停止后续触发，不取消当前运行；如需停止，打开对应 会话使用正常的停止按钮。</p><p>「运行记录」显示最近 100 次运行。立即运行后进入运行记录，可打开会话查看结果 或处理授权。新任务默认使用 Ask 权限和当前默认模型；旧任务在主动修改这些选项前保持 原有行为。启用前请核对提示词和所选服务的费用。</p><p>旧任务只有明确编辑并保存周期后才会自动执行。Plan 和 Goal 模式不支持无人值守 执行。本版不安装后台系统服务，不包含云端调度或 Cron 表达式。</p><h2 id="更新说明-尚未发布" tabindex="-1">更新说明（尚未发布） <a class="header-anchor" href="#更新说明-尚未发布" aria-label="Permalink to &quot;更新说明（尚未发布）&quot;">​</a></h2><p>补齐应用运行期间的自动执行、每小时间隔循环、时分设置、星期多选、任务级项目／权限／模型选择、编辑、暂停／启用、侧边栏 时钟入口和运行记录。旧数据保持兼容，仅设置了周期的旧任务不会自动启动。</p><h2 id="在对话中管理任务" tabindex="-1">在对话中管理任务 <a class="header-anchor" href="#在对话中管理任务" aria-label="Permalink to &quot;在对话中管理任务&quot;">​</a></h2><p>在 Agent 模式下，可要求 AI 创建、查询、修改或删除当前对话所属项目的定时任务， 例如“把项目巡检改到 15:30”。通过正常工具权限流程执行；Ask 模式下修改操作需要授权， Plan／Goal 模式不支持这些工具。不能查看或修改其他项目的任务。</p><p>AI 设置的具体时间会在表单中显示为自定义时间。修改名称、提示词时保留它； 只有明确选择某个时段，才替换成该时段的默认时间。</p><p>任务还可独立保存 <code>thinkingLevel</code>，取值与会话相同（包括 <code>off</code> 和 <code>omit</code>）。 模型和推理等级直接复用主对话框的完整选择器及交互逻辑，仅将保存回调接到任务草稿。 未配置此字段的旧任务仍以 <code>off</code> 运行；清空字段恢复旧行为，不需要数据库迁移。</p></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("zh-CN/guide/automations.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const automations = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  automations as default
};

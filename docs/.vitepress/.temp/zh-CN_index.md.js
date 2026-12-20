import { ssrRenderAttrs } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const __pageData = JSON.parse('{"title":"PI-Desktop","titleTemplate":"可拆卸的 AI Agent 桌面工作台","description":"","frontmatter":{"layout":"home","title":"PI-Desktop","titleTemplate":"可拆卸的 AI Agent 桌面工作台","hero":{"name":"PI-Desktop","text":"可拆卸的 AI Agent 桌面工作台。","tagline":"把项目、Agent、模型、插件和工作流，装进一个长期可用的桌面环境。","actions":[{"theme":"brand","text":"立即下载","link":"https://github.com/vastsa/PI-Desktop/releases/latest"},{"theme":"alt","text":"使用文档","link":"/zh-CN/guide/"}]}},"headers":[],"relativePath":"zh-CN/index.md","filePath":"zh-CN/index.md","lastUpdated":1797749727000}');
const _sfc_main = { name: "zh-CN/index.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("zh-CN/index.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  index as default
};

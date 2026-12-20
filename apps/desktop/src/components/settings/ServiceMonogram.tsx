/**
 * The tile that leads an AI service (D625). Known providers carry the artwork
 * injected from the original DriFox app; services without an asset keep the
 * quiet letter monogram (a name without a letter or digit falls back to the
 * generic server glyph).
 */
import { IconServer } from "../icons";
import { monogramLetter } from "./service-row-status";
import baiduIcon from "../../assets/providers/baidu.svg";
import codebuddyIcon from "../../assets/providers/codebuddy.svg";
import deepseekIcon from "../../assets/providers/deepseek.svg";
import geminiIcon from "../../assets/providers/gemini.svg";
import githubIcon from "../../assets/providers/github.svg";
import minimaxIcon from "../../assets/providers/minimax.svg";
import opencodeIcon from "../../assets/providers/opencode.svg";
import qwenIcon from "../../assets/providers/qwen.svg";
import siliconflowIcon from "../../assets/providers/siliconflow.png";
import volcengineIcon from "../../assets/providers/volcengine.svg";
import zhipuIcon from "../../assets/providers/zhipu.svg";

export function providerIcon(name: string): string | null {
  const n = name.toLowerCase();
  if (n.includes("codebuddy")) return codebuddyIcon;
  if (n.includes("deepseek")) return deepseekIcon;
  if (n.includes("gemini") || n.includes("google")) return geminiIcon;
  if (n.includes("copilot") || n.includes("github")) return githubIcon;
  if (n.includes("minimax")) return minimaxIcon;
  if (n.includes("opencode")) return opencodeIcon;
  if (n.includes("siliconflow") || n.includes("硅基")) return siliconflowIcon;
  if (
    n.includes("zhipu") ||
    n.includes("智谱") ||
    n.includes("z.ai") ||
    n.includes("zai") ||
    n.includes("bigmodel")
  ) {
    return zhipuIcon;
  }
  if (
    n.includes("volcengine") ||
    n.includes("volces") ||
    n.includes("ark") ||
    n.includes("火山") ||
    n.includes("方舟")
  ) {
    return volcengineIcon;
  }
  if (n.includes("baidu") || n.includes("qianfan") || n.includes("千帆")) return baiduIcon;
  if (
    n.includes("qwen") ||
    n.includes("通义") ||
    n.includes("dashscope") ||
    n.includes("alibaba") ||
    n.includes("阿里") ||
    n.includes("bailian") ||
    n.includes("百炼")
  ) {
    return qwenIcon;
  }
  return null;
}

export function ServiceMonogram({ name }: { name: string }) {
  const icon = providerIcon(name);
  const letter = monogramLetter(name);
  return (
    <span className="service-monogram" aria-hidden>
      {icon ? (
        <img className="service-monogram-img" src={icon} alt="" draggable={false} />
      ) : (
        letter || <IconServer size={14} />
      )}
    </span>
  );
}

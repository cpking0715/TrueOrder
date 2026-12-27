/** 买家行业词的受众默认词与行业预设：留空兜底提示 + 一键填入（默认词须与后端 domain/parse.py 的兜底词保持一致）。 */

import { computed, type Ref } from "vue";

export type BuyerTypeValue = "importer" | "factory" | "both";

// 受众角色词 = 后端留空时的兜底词（backend/app/domain/parse.py 的 _DEFAULT_BUYER_KEYWORDS）
const ROLE_KEYWORDS: Record<"importer" | "factory", string> = {
  importer: "IMPORT;TRADING;WHOLESALE;DISTRIBUT",
  factory: "MANUFACTUR;MILL;FACTORY;INDUSTRIES",
};

// 行业词按公司名/地址的大写子串匹配（如 "KIDS" 可命中 KIDSWEAR、KIDS CLOTHING），故取单词不取长短语
const INDUSTRY_PRESETS = {
  childrenswear: { label: "童装", words: "KIDS;CHILDREN;BABY;INFANT;TODDLER" },
} as const;

export type IndustryPresetKey = keyof typeof INDUSTRY_PRESETS;

function roleWords(buyerType: BuyerTypeValue): string[] {
  const list =
    buyerType === "both"
      ? [...ROLE_KEYWORDS.importer.split(";"), ...ROLE_KEYWORDS.factory.split(";")]
      : ROLE_KEYWORDS[buyerType].split(";");
  return [...new Set(list)];
}

/** 表单文本 → 去重大写关键词数组；逗号（含中文逗号）与分号均可作分隔（与后端 _split_keywords 口径一致）。 */
export function splitKeywords(text: string): string[] {
  return [...new Set(text.replace(/[,，]/g, ";").split(";").map((kw) => kw.trim().toUpperCase()).filter(Boolean))];
}

export function useKeywordPresets(buyerType: Ref<BuyerTypeValue>) {
  const placeholder = computed(() => `留空自动使用：${roleWords(buyerType.value).join(";")}`);
  const presets = Object.entries(INDUSTRY_PRESETS).map(([key, p]) => ({
    key: key as IndustryPresetKey,
    label: p.label,
  }));

  /** 填入 = 行业词 + 当前受众角色词；填后覆盖留空兜底，用户仍可手动增删。 */
  function fillPreset(key: IndustryPresetKey): string {
    const preset = INDUSTRY_PRESETS[key];
    return [...new Set([...preset.words.split(";"), ...roleWords(buyerType.value)])].join(";");
  }

  return { placeholder, presets, fillPreset };
}

import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "zh" | "en" | "cn";

const dicts = {
  zh: {
    back: "← 返回主頁",
    products: "產品",
    knowledge: "剪刀小知識",
    contact: "聯絡我們",
    rightHand: "右手系列",
    leftHand: "左手系列",
  },
  en: {
    back: "← Home",
    products: "Products",
    knowledge: "Guide",
    contact: "Contact",
    rightHand: "Right-handed",
    leftHand: "Left-handed",
  },
  cn: {
    back: "← 返回主页",
    products: "产品",
    knowledge: "剪刀小知识",
    contact: "联系我们",
    rightHand: "右手系列",
    leftHand: "左手系列",
  },
};

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string } | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("zh");
  const t = (k: string) => dicts[lang][k as keyof typeof dicts.zh] || k;
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLang must be used inside LangProvider");
  return v;
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BackHome } from "@/components/back-home";
import { LangSwitch } from "@/components/lang-switch";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/products")({ component: Products });

type Item = {
  name: string;
  img: string;
  tag: { zh: string; en: string; cn: string };
  desc: { zh: string; en: string; cn: string };
};

const products: Item[] = [
  { name: "DBH-65", img: "/products/dbh-65.jpg", tag: { zh: "6.5吋 大馬士革鋼雙劍刃角度剪", en: "6.5\" Damascus double-bevel offset", cn: "6.5吋 大马士革钢双剑刃角度剪" }, desc: { zh: "劍刃角比例 8:2。劍鋒設計讓剪切更有力，軸承運作。", en: "8:2 bevel. Sword-point design for stronger cuts.", cn: "剑刃角比例 8:2。" } },
  { name: "VG-60", img: "/products/p7074.jpg", tag: { zh: "單劍刃剪｜VG-10", en: "Single bevel｜VG-10", cn: "单剑刃剪｜VG-10" }, desc: { zh: "VG-10 鋼材，硬度 HRc 60-62。", en: "VG-10 steel, HRc 60-62.", cn: "VG-10 钢材。" } },
];

const leftHanded: Item[] = [
  { name: "SF-70L", img: "/products/p7083.jpg", tag: { zh: "7吋 左手直剪", en: "7\" left-handed straight", cn: "7吋 左手直剪" }, desc: { zh: "適合左手使用。", en: "For left-handed use.", cn: "适合左手使用。" } },
];

function Products() {
  const [zoom, setZoom] = useState<{ src: string; name: string } | null>(null);
  const { lang, t } = useLang();

  return (
    <main className="min-h-screen bg-ink pb-10 text-paper">
      <LangSwitch />
      <BackHome />
      <header className="px-5 pt-4 pb-6">
        <p className="text-xs tracking-brand text-mute">PRODUCTS</p>
        <h1 className="mt-2 text-2xl font-medium">{t("products")}</h1>
      </header>

      <section className="px-5">
        <h2 className="mb-3 text-sm tracking-wide text-mute">{t("rightHand")}</h2>
        <div className="space-y-4">
          {products.map((p) => (
            <div key={p.name} className="border border-paper/20 p-4">
              <img src={p.img} alt={p.name} className="w-full" />
              <h3 className="mt-2 font-medium">{p.name}</h3>
              <p className="text-sm text-mute">{p.tag[lang]}</p>
              <p className="mt-1 text-sm">{p.desc[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 px-5">
        <h2 className="mb-3 text-sm tracking-wide text-mute">{t("leftHand")}</h2>
        <div className="space-y-4">
          {leftHanded.map((p) => (
            <div key={p.name} className="border border-paper/20 p-4">
              <img src={p.img} alt={p.name} className="w-full" />
              <h3 className="mt-2 font-medium">{p.name}</h3>
              <p className="text-sm text-mute">{p.tag[lang]}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

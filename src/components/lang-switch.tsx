import { useLang } from "@/lib/i18n";

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="fixed top-3 right-3 z-20 flex gap-2 text-xs">
      <button onClick={() => setLang("zh")} className={lang === "zh" ? "text-paper" : "text-mute"}>繁</button>
      <button onClick={() => setLang("cn")} className={lang === "cn" ? "text-paper" : "text-mute"}>简</button>
      <button onClick={() => setLang("en")} className={lang === "en" ? "text-paper" : "text-mute"}>EN</button>
    </div>
  );
}

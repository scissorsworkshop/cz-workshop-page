import { createFileRoute } from "@tanstack/react-router";
import { BackHome } from "@/components/back-home";
import { LangSwitch } from "@/components/lang-switch";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/knowledge")({ component: Knowledge });

function Knowledge() {
  const { t } = useLang();

  return (
    <main className="min-h-screen bg-ink pb-10 text-paper">
      <LangSwitch />
      <BackHome />
      <header className="px-5 pt-4 pb-6">
        <p className="text-xs tracking-brand text-mute">KNOWLEDGE</p>
        <h1 className="mt-2 text-2xl font-medium">{t("knowledge")}</h1>
      </header>

      <section className="px-5 space-y-6">
        <article>
          <h2 className="text-lg font-medium">鋼材介紹</h2>
          <p className="mt-2 text-sm text-mute">
            VG-10、ATS-314、440C、AUS8 等日本優質鋼材，硬度高、鋒利持久。
          </p>
        </article>

        <article>
          <h2 className="text-lg font-medium">使用與保養</h2>
          <ul className="mt-2 space-y-2 text-sm">
            <li>• 選擇適合手型的柄與指環</li>
            <li>• 使用後清潔並上油</li>
            <li>• 定期專業研磨</li>
            <li>• 直剪適合線條，牙剪適合打薄</li>
          </ul>
        </article>
      </section>
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { BackHome } from "@/components/back-home";
import { LangSwitch } from "@/components/lang-switch";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({ component: Contact });

function Contact() {
  const { t } = useLang();
  return (
    <main className="min-h-screen bg-ink pb-10 text-paper">
      <LangSwitch />
      <BackHome />
      <header className="px-5 pt-4 pb-6">
        <p className="text-xs tracking-brand text-mute">CONTACT</p>
        <h1 className="mt-2 text-2xl font-medium">{t("contact")}</h1>
      </header>

      <section className="px-5">
        <article className="border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg font-medium">Bobby Chan</h2>
          <p className="mt-1 text-sm text-mute">星剪工房 · Scissors Workshop</p>

          <div className="mt-6">
            <p className="text-xs tracking-wide text-mute">{t("phone")}</p>
            <a href="https://wa.me/85294539682" className="mt-1 block text-xl tracking-wide text-paper">
              +852 9453 9682
            </a>
          </div>

          <a
            href="https://wa.me/85294539682"
            className="mt-6 flex h-12 items-center justify-center gap-2 bg-[#25D366] text-sm font-medium tracking-wide text-white"
          >
            WhatsApp
          </a>

          <div className="mt-6">
            <p className="text-xs tracking-wide text-mute">{t("follow")}</p>
            <div className="mt-3 flex gap-3">
              <a href="https://www.facebook.com/ScissorsWorkshop" className="flex h-11 flex-1 items-center justify-center bg-[#1877F2] text-sm font-medium text-white">
                Facebook
              </a>
              <a href="https://www.instagram.com/scissorsworkshop" className="flex h-11 flex-1 items-center justify-center text-sm font-medium text-white" style={{ background: "linear-gradient(45deg,#f09433,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888)" }}>
                Instagram
              </a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

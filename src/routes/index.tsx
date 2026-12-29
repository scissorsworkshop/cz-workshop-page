import { createFileRoute, Link } from "@tanstack/react-router";
import { LangSwitch } from "@/components/lang-switch";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const { t } = useLang();
  const panels = [
    { to: "/knowledge", src: "/brand/panel-left.jpg", label: t("knowledge") },
    { to: "/products", src: "/brand/panel-mid.jpg", label: t("products") },
    { to: "/contact", src: "/brand/panel-right.jpg", label: t("contact") },
  ];

  return (
    <main className="min-h-screen bg-ink text-paper">
      <LangSwitch />
      <header className="px-5 pt-12 pb-7 text-center">
        <p className="text-xs font-medium tracking-brand text-paper">SCISSORS WORKSHOP</p>
        <img
          src="/brand/wordmark.png"
          alt="星剪工房"
          className="mx-auto mt-7 w-[88%] max-w-2xl"
        />
      </header>

      <Link
        to="/products"
        className="block transition duration-150 active:brightness-90 active:scale-[0.99] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-paper"
      >
        <img
          src="/brand/hero.jpg"
          alt=""
          className="w-full"
        />
      </Link>

      <div className="grid grid-cols-3 gap-px bg-ink">
        {panels.map((p) => (
          <Link
            key={p.to}
            to={p.to}
            className="relative aspect-[3/4] overflow-hidden bg-ink"
          >
            <img src={p.src} alt={p.label} className="h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-ink/70 py-2 text-center text-xs tracking-wider text-paper">
              {p.label}
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}

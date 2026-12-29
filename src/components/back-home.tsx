import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export function BackHome() {
  const { t } = useLang();
  return (
    <Link to="/" className="inline-block px-5 pt-4 text-sm text-mute">
      {t("back")}
    </Link>
  );
}

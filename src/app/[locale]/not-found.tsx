import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const SECONDARY_LINKS = [
  { href: "/proyectos/porcitech", key: "porcitech" },
  { href: "/#contacto", key: "contact" },
] as const;

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center gap-5 px-4 py-20">
      <p className="font-mono text-xs font-semibold text-cyan-400">{"// error 404"}</p>
      <h1 className="text-3xl font-bold tracking-tight text-white">{t("heading")}</h1>
      <p className="text-sm leading-relaxed text-slate-300">
        {t("text")}
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 px-5 text-sm font-semibold text-slate-950 transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
        >
          {t("home")}
        </Link>
        {SECONDARY_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="glass-card inline-flex h-11 items-center rounded-xl px-5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
          >
            {t(link.key)}
          </Link>
        ))}
      </div>
    </section>
  );
}

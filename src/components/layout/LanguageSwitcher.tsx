"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const NAMES = { es: "Español", en: "English" } as const;

export function LanguageSwitcher() {
  const activeLocale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("LanguageSwitcher");

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="inline-flex items-center rounded-xl border border-slate-800/90 bg-slate-900/60 p-0.5 font-mono text-xs backdrop-blur-md"
    >
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          hrefLang={locale}
          lang={locale}
          title={NAMES[locale]}
          aria-current={locale === activeLocale ? "true" : undefined}
          className="inline-flex h-8 min-w-9 items-center justify-center rounded-lg px-2 font-semibold uppercase text-slate-300 transition hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:outline-none aria-[current=true]:bg-cyan-500/15 aria-[current=true]:text-cyan-300 max-lg:h-10 max-lg:min-w-11 max-lg:aria-[current=true]:hidden"
        >
          {locale}
        </Link>
      ))}
    </div>
  );
}

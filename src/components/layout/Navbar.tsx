import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Link } from "@/i18n/navigation";
import { CommandMenu } from "@/components/layout/CommandMenu";

const navItems = [
  { label: "PorciTech", href: "/#porcitech" },
  { key: "projects", href: "/#proyectos" },
  { key: "profile", href: "/#perfil" },
  { label: "Stack", href: "/#stack" },
  { key: "contact", href: "/#contacto" },
] as const;

export function Navbar() {
  const t = useTranslations("Navbar");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/70 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex min-h-11 items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-slate-100 transition-colors hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:outline-none"
        >
          <span className="inline-flex h-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-slate-900/80 px-2 font-mono text-xs font-bold text-cyan-400 transition group-hover:border-cyan-400/60 group-hover:bg-cyan-500/10">
            {"<SA />"}
          </span>
          <span className="hidden sm:inline-block">
            <span className="text-cyan-400">~/</span>santiagoavirama
            <span className="text-indigo-400">.dev</span>
          </span>
        </Link>

        <nav
          aria-label={t("label")}
          className="hidden items-center gap-1 rounded-full border border-slate-800/80 bg-slate-900/50 px-2 py-1 backdrop-blur-md lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium transition focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:outline-none text-slate-300 hover:bg-slate-800/70 hover:text-cyan-300"
            >
              {"key" in item ? t(item.key) : item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <CommandMenu />
        </div>
      </div>
    </header>
  );
}

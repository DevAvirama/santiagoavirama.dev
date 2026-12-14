import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";

export const metadata: Metadata = {
  title: "Página no encontrada",
  alternates: { canonical: null },
  robots: { index: false },
};

const SECONDARY_LINKS = [
  { href: "/proyectos/porcitech", label: "Caso PorciTech" },
  { href: "/#contacto", label: "Contacto" },
];

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center gap-5 px-4 py-20">
      <p className="font-mono text-xs font-semibold text-cyan-400">{"// error 404"}</p>
      <h1 className="text-3xl font-bold tracking-tight text-white">Esta página no existe</h1>
      <p className="text-sm leading-relaxed text-slate-300">
        Puede que el enlace esté mal escrito o que la página se haya movido.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 px-5 text-sm font-semibold text-slate-950 transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
        >
          Ir al inicio
        </Link>
        {SECONDARY_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="glass-card inline-flex h-11 items-center rounded-xl px-5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}

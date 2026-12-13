import {
  ArrowUpRightIcon,
  Code2Icon,
  DownloadIcon,
  MailIcon,
  TerminalIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { CopyEmailButton } from "@/components/sections/CopyEmailButton";
import { CONTACT } from "@/data/contact";

const CONTACT_EMAIL = CONTACT.email;

const secondaryCta =
  "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 text-sm font-medium text-slate-100 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:outline-none";

export function ContactSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="scroll-mt-20 py-12 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal duration={0.55}>
          <SpotlightCard className="rounded-3xl p-8 sm:p-10 lg:p-12">
          {/* Malla de gradiente suave cian/índigo de fondo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                06 // Contacto Directo & Colaboración
              </span>
              <h2
                id="contacto-heading"
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                ¿Buscas un Desarrollador Full Stack para tu equipo o un proyecto a
                medida?
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Estoy disponible para integrarme a equipos de ingeniería de
                software, así como para diseñar y desarrollar soluciones web,
                APIs y sistemas a medida con altos estándares de calidad y
                seguridad.
              </p>

              <div className="flex items-center gap-2 pt-1 font-mono text-xs text-slate-300">
                <span className="inline-flex size-6 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  <TerminalIcon className="size-3.5" />
                </span>
                <span>Popayán, Cauca, Colombia • Trabajo Remoto / Híbrido</span>
              </div>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-5">
              <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-800/90 bg-slate-950/85 p-5 shadow-inner">
                <span className="font-mono text-[11px] text-slate-400">
                  Correo electrónico directo:
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    data-track="correo"
                    className="max-lg:inline-flex max-lg:min-h-11 max-lg:items-center break-all font-mono text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200 hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <CopyEmailButton email={CONTACT_EMAIL} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                    data-track="correo"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
                >
                  <MailIcon className="size-4" />
                  <span>Enviar Correo</span>
                </a>

                <a href={CONTACT.cvEs} download data-track="cv-es" className={secondaryCta}>
                  <DownloadIcon className="size-4 text-cyan-400" />
                  <span>Descargar CV</span>
                </a>

                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" data-track="linkedin" className={secondaryCta}>
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </a>

                <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" data-track="github" className={secondaryCta}>
                  <Code2Icon className="size-4 text-cyan-400" />
                  <span>GitHub</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </div>

              <a
                href={CONTACT.cvEn}
                download
                data-track="cv-en"
                lang="en"
                className="self-center py-2 max-lg:py-3.5 text-xs text-slate-300 underline underline-offset-4 hover:text-cyan-300"
              >
                Download resume in English
              </a>
            </div>
          </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}

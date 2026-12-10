import Link from "next/link";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CheckCircle2Icon,
  CpuIcon,
  DownloadIcon,
  EyeIcon,
  GlobeIcon,
  LayersIcon,
  ServerIcon,
  SmartphoneIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { flagshipProject } from "@/data/projects";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { StatusPulse } from "@/components/motion/StatusPulse";
import { TechBadge } from "@/components/motion/TechBadge";

function getModuleIcon(label: string) {
  const normalized = label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (normalized.includes("nextjs") || normalized.includes("web")) {
    return GlobeIcon;
  }
  if (normalized.includes("api")) {
    return ServerIcon;
  }
  if (normalized.includes("vision")) {
    return EyeIcon;
  }
  return SmartphoneIcon;
}

export function FlagshipProjectSection() {
  const modules = flagshipProject.modules ?? [];

  return (
    <section
      id="porcitech"
      aria-labelledby="porcitech-heading"
      className="scroll-mt-20 py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            01 // Caso de Estudio Insignia (Flagship)
          </span>
          <h2
            id="porcitech-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Ingeniería Distribuida Aplicada al Sector Agroindustrial
          </h2>
        </Reveal>

        <Reveal duration={0.55}>
          <SpotlightCard className="rounded-3xl p-6 sm:p-8 lg:p-10">
          {/* Resplandor ambiental en la esquina superior derecha */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-linear-to-br from-cyan-500/20 via-indigo-500/15 to-transparent blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-start">
            <div className="min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge className="inline-flex h-auto min-h-6 max-w-full shrink items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-left font-mono text-[11px] leading-snug whitespace-normal break-words text-emerald-300 shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)] sm:text-xs">
                  <StatusPulse
                    sizeClassName="size-1.5 shrink-0"
                    glowClassName="shadow-[0_0_6px_rgba(52,211,153,0.9)]"
                  />
                  <span className="min-w-0 break-words">{flagshipProject.status}</span>
                </Badge>
                <span className="max-w-full rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] leading-snug break-words text-indigo-300 sm:text-xs">
                  Rol: {flagshipProject.role}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                {flagshipProject.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
              {flagshipProject.liveUrl && (
                <a
                  href={flagshipProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-linear-to-r from-emerald-400 to-cyan-400 px-4 text-sm font-semibold text-slate-950 shadow-[0_0_25px_-5px_rgba(16,185,129,0.5)] transition-all hover:brightness-110 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
                >
                  <GlobeIcon className="size-4" />
                  <span>porcitech.me</span>
                  <ArrowUpRightIcon className="size-4" />
                </a>
              )}

              {flagshipProject.mobileAppUrl && (
                <a
                  href={flagshipProject.mobileAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 font-mono text-xs font-semibold text-emerald-300 transition-all hover:border-emerald-400/60 hover:bg-emerald-500/20 hover:text-white focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
                >
                  <DownloadIcon className="size-4" />
                  <span>App Android (APK)</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              )}

              {flagshipProject.caseStudySlug && (
                <Link
                  href={`/proyectos/${flagshipProject.caseStudySlug}`}
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 text-sm font-semibold text-cyan-200 transition-all hover:border-cyan-400/60 hover:bg-cyan-500/20 hover:text-white focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
                >
                  <BookOpenIcon className="size-4 text-cyan-300" />
                  <span>Caso de Estudio</span>
                  <ArrowUpRightIcon className="size-4" />
                </Link>
              )}
            </div>
          </div>

          <div className="relative mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-justify hyphens-auto text-sm leading-relaxed text-slate-300 sm:text-base">
                {flagshipProject.summary}
              </p>

              <div className="space-y-3">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  <CpuIcon className="size-3.5 text-cyan-400" />
                  <span>Hitos de Arquitectura e Ingeniería</span>
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {flagshipProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                      <span className="text-justify hyphens-auto">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {flagshipProject.stack.map((tech) => (
                  <TechBadge key={tech}>
                    <Badge
                      variant="outline"
                      className="border-slate-700/80 bg-slate-950/70 font-mono text-[11px] text-cyan-200"
                    >
                      {tech}
                    </Badge>
                  </TechBadge>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                <LayersIcon className="size-3.5 text-indigo-400" />
                <span>Módulos Desacoplados del Ecosistema (4 Repositorios)</span>
              </h4>

              <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {modules.map((mod) => {
                  const ModIcon = getModuleIcon(mod.label);
                  return (
                    <StaggerItem key={mod.label}>
                      <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl p-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex size-7 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 shadow-[0_0_12px_-2px_rgba(34,211,238,0.3)]">
                                <ModIcon className="size-3.5" />
                              </span>
                              <span className="font-mono text-sm font-semibold text-white transition-colors group-hover:text-cyan-300">
                                {mod.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {mod.liveUrl && (
                                <a
                                  href={mod.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Abrir ${mod.label} en producción`}
                                  className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-300 transition-colors hover:border-emerald-400/60 hover:text-white"
                                >
                                  <span>Live</span>
                                  <ArrowUpRightIcon className="size-3" />
                                </a>
                              )}
                              {mod.downloadUrl && (
                                <a
                                  href={mod.downloadUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Descargar APK de ${mod.label}`}
                                  className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-300 transition-colors hover:border-emerald-400/60 hover:text-white"
                                >
                                  <span>APK</span>
                                  <ArrowUpRightIcon className="size-3" />
                                </a>
                              )}
                              <a
                                href={mod.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Abrir repositorio de ${mod.label} en GitHub`}
                                className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-xs text-cyan-400 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                              >
                                <span>Repo</span>
                                <ArrowUpRightIcon className="size-3" />
                              </a>
                            </div>
                          </div>
                          <p className="text-justify hyphens-auto text-xs leading-relaxed text-slate-300">
                            {mod.description}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1 border-t border-slate-800/70 pt-3">
                          {mod.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded border border-slate-800 bg-slate-950/90 px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </SpotlightCard>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            </div>
          </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CheckIcon,
  Code2Icon,
  CpuIcon,
  GlobeIcon,
  LockIcon,
  ServerIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Disclosure } from "@/components/ui/disclosure";
import { getProjects } from "@/data/localized";
import type { ProjectItem } from "@/types/portfolio";
import { ProjectBrief } from "@/components/sections/ProjectBrief";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { TechBadge } from "@/components/motion/TechBadge";
import { Reveal } from "@/components/motion/Reveal";

function getProjectCategoryIcon(id: string) {
  if (id.includes("rag")) return SparklesIcon;
  if (id.includes("doc-scan")) return CpuIcon;
  if (id.includes("inclusion")) return ShieldCheckIcon;
  if (id.includes("api")) return ServerIcon;
  return GlobeIcon;
}

function renderProject(
  project: ProjectItem,
  index: number,
  t: ReturnType<typeof useTranslations<"Projects">>,
) {
            const CategoryIcon = getProjectCategoryIcon(project.id);
            return (
              <Reveal key={project.id} delay={(index % 2) * 80}>
                <SpotlightCard
                  as="article"
                  className="flex h-full flex-col justify-between rounded-2xl p-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                      <div className="flex max-w-full min-w-0 items-start gap-2.5 sm:items-center">
                        <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 sm:mt-0">
                          <CategoryIcon className="size-4" />
                        </span>
                        <Badge
                          variant="outline"
                          className={`h-auto min-h-6 max-w-full shrink rounded-2xl px-2.5 py-1 text-left font-mono text-xs leading-snug whitespace-normal break-words sm:text-xs ${
                            project.tier === "client"
                              ? "border-indigo-500/35 bg-indigo-500/15 text-indigo-300"
                              : "border-emerald-500/35 bg-emerald-500/15 text-emerald-300"
                          }`}
                        >
                          {project.status}
                        </Badge>
                      </div>
                      <span className="font-mono text-xs leading-snug break-words text-slate-400 sm:text-xs">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {project.title}
                    </h3>

                    <ProjectBrief brief={project.brief} />

                  </div>

                  <div className="mt-6 space-y-4 border-t border-slate-800/80 pt-4">
                    <Disclosure label={t("details")}>
                    <ul className="space-y-2 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-300">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-cyan-400" />
                          <span >{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech, idx) => (
                        <TechBadge
                          key={tech}
                          className={`rounded-md border px-2 py-0.5 font-mono text-xs ${
                            idx % 3 === 0
                              ? "border-cyan-500/25 bg-cyan-500/10 text-cyan-200"
                              : idx % 3 === 1
                                ? "border-indigo-500/25 bg-indigo-500/10 text-indigo-200"
                                : "border-slate-700/80 bg-slate-950/80 text-slate-300"
                          }`}
                        >
                          {tech}
                        </TechBadge>
                      ))}
                    </div>

                    </Disclosure>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {project.caseStudySlug && (
                        <Link
                          href={`/proyectos/${project.caseStudySlug}`}
                          className="inline-flex items-center gap-1.5 rounded-lg max-lg:min-h-11 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-300 ring-1 ring-cyan-500/35 transition hover:bg-cyan-500/25 hover:text-white"
                        >
                          <BookOpenIcon className="size-3.5" />
                          <span>{t("caseStudy")}</span>
                        </Link>
                      )}

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 max-lg:min-h-11 font-mono text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300 hover:underline"
                        >
                          <Code2Icon className="size-3.5" />
                          <span>{t("repository")}</span>
                          <ArrowUpRightIcon className="size-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-400">
                          <LockIcon className="size-3 text-slate-500" />
                          <span>{t("institutionalRepo")}</span>
                        </span>
                      )}

                      {project.liveUrl?.startsWith("/") && (
                        <Link
                          href={project.liveUrl}
                          className="inline-flex items-center gap-1.5 max-lg:min-h-11 font-mono text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
                        >
                          <GlobeIcon className="size-3.5" />
                          <span>{t("demo")}</span>
                        </Link>
                      )}

                      {project.liveUrl && !project.liveUrl.startsWith("/") && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 max-lg:min-h-11 font-mono text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
                        >
                          <GlobeIcon className="size-3.5" />
                          <span>
                            {project.tier === "client"
                              ? t("liveSite")
                              : t("liveApi")}
                          </span>
                          <ArrowUpRightIcon className="size-3.5" />
                        </a>
                      )}
                    </div>
                    {project.note && (
                      <p className="font-mono text-xs text-slate-400">{project.note}</p>
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
}

export function ProjectsGridSection() {
  const t = useTranslations("Projects");
  const { featuredProjects } = getProjects(useLocale());

  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-heading"
      className="scroll-mt-20 py-12 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            {t("eyebrow")}
          </span>
          <h2
            id="proyectos-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {t("heading")}
          </h2>
          <p className="max-w-2xl text-sm text-slate-400 sm:text-base">
            {t("intro")}
          </p>
        </Reveal>

        {/* Cada tarjeta observa su propio viewport: en móvil (1 columna) ninguna
            depende de que el grid completo alcance el umbral de visibilidad. */}
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          {featuredProjects.slice(0, 2).map((project, index) => renderProject(project, index, t))}
        </div>

        <Disclosure
          label={t("more", { count: featuredProjects.length - 2 })}
          className="mt-6"
        >
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
            {featuredProjects.slice(2).map((project, index) => renderProject(project, index, t))}
          </div>
        </Disclosure>
      </div>
    </section>
  );
}

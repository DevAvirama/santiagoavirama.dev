import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  Code2Icon,
  DownloadIcon,
  GlobeIcon,
  TerminalIcon,
  UserCheckIcon,
} from "lucide-react";
import { alternatesFor, localizedPath } from "@/i18n/alternates";
import { Badge } from "@/components/ui/badge";
import { DocScanDemo } from "@/components/demo/DocScanDemo";
import { PorciTechFlow } from "@/components/demo/PorciTechFlow";
import { PorciTechShots } from "@/components/demo/PorciTechShots";
import { ProjectBrief } from "@/components/sections/ProjectBrief";
import { mdxComponents, slugify } from "@/components/mdx/MdxComponents";
import { Reveal } from "@/components/motion/Reveal";
import { TechBadge } from "@/components/motion/TechBadge";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT } from "@/data/contact";
import { getProjects } from "@/data/localized";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/mdx";

interface ProjectCaseStudyPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectCaseStudyPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProjectBySlug(slug, locale);
  const t = await getTranslations({ locale, namespace: "CaseStudy" });

  if (!project) {
    return {
      title: t("notFound"),
    };
  }

  return {
    title: project.frontmatter.title,
    description: project.frontmatter.summary,
    alternates: alternatesFor(`/proyectos/${project.slug}`, locale),
    openGraph: {
      title: project.frontmatter.title,
      description: project.frontmatter.summary,
      type: "article",
      locale: locale === "en" ? "en_US" : "es_CO",
      url: `https://santiagoavirama.dev${localizedPath(`/proyectos/${project.slug}`, locale)}`,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectCaseStudyPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = await getProjectBySlug(slug, locale);
  const t = await getTranslations("CaseStudy");

  if (!project) {
    notFound();
  }

  const { frontmatter, content } = project;
  const { flagshipProject } = getProjects(locale);

  const caseStudyStructuredData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: frontmatter.title,
    description: frontmatter.summary,
    url: `https://santiagoavirama.dev${localizedPath(`/proyectos/${slug}`, locale)}`,
    inLanguage: locale === "en" ? "en" : "es-CO",
    ...(frontmatter.date ? { datePublished: frontmatter.date } : {}),
    author: {
      "@type": "Person",
      name: "Santiago Avirama",
      url: "https://santiagoavirama.dev",
      sameAs: [CONTACT.github, CONTACT.linkedin],
    },
    publisher: {
      "@type": "Person",
      name: "Santiago Avirama",
      url: "https://santiagoavirama.dev",
    },
    keywords: frontmatter.stack.join(", "),
    about: frontmatter.stack.map((tech) => ({
      "@type": "Thing",
      name: tech,
    })),
  };

  const isFlagship = slug === "porcitech";
  const tableOfContents = [
    { id: "como-funciona", label: t("howItWorks") },
    { id: "la-app", label: t("app") },
    ...[...content.matchAll(/^## (.+)$/gm)].map((match) => ({
      id: slugify(match[1] ?? ""),
      label: (match[1] ?? "").replace(/\s*\(.*\)$/, ""),
    })),
    { id: "codigo", label: t("codeAndDownloads") },
  ];

  // En PorciTech va al final; en los demás casos, en la cabecera.
  const resources = (
    <>
            {frontmatter.stack.length > 0 && (
              <div style={{ "--enter-delay": "240ms" } as React.CSSProperties} className="enter relative mt-6 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-5">
                {frontmatter.stack.map((tech) => (
                  <TechBadge key={tech}>
                    <Badge
                      variant="outline"
                      className="border-slate-700/80 bg-slate-950/80 font-mono text-xs text-cyan-200 transition-colors duration-200 hover:border-emerald-500/40"
                    >
                      {tech}
                    </Badge>
                  </TechBadge>
                ))}
              </div>
            )}

            {(frontmatter.liveUrl || frontmatter.mobileAppUrl) && (
              <div style={{ "--enter-delay": "300ms" } as React.CSSProperties} className="enter relative mt-6 flex flex-wrap gap-3 border-t border-slate-800/80 pt-5">
                {frontmatter.liveUrl && (
                  <a
                    href={frontmatter.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 max-lg:h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 text-xs font-semibold text-slate-950 transition hover:brightness-110"
                  >
                    <GlobeIcon className="size-4" />
                    <span>{t("openPlatform")}</span>
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                )}

                {frontmatter.mobileAppUrl && (
                  <a
                    href={frontmatter.mobileAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 max-lg:h-11 items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 font-mono text-xs font-semibold text-emerald-300 transition hover:border-emerald-400/60 hover:bg-emerald-500/20 hover:text-white"
                  >
                    <DownloadIcon className="size-4" />
                    <span>{t("downloadApk")}</span>
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                )}
                {frontmatter.mobileAppUrl && (
                  <p className="basis-full font-mono text-xs text-slate-400">
                    {t("apkNote")}
                  </p>
                )}
              </div>
            )}

            {frontmatter.repos.length > 0 && (
              <div style={{ "--enter-delay": "360ms" } as React.CSSProperties} className="enter relative mt-5 flex flex-wrap gap-2.5 border-t border-slate-800/80 pt-5">
                {frontmatter.repos.map((repo) => (
                  <a
                    key={repo.url}
                    data-track="repo"
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-lg:min-h-11 items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/85 px-3 py-1.5 font-mono text-xs font-medium text-cyan-400 transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-300"
                  >
                    <Code2Icon className="size-3.5" />
                    <span>{repo.label}</span>
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                ))}
              </div>
            )}
    </>
  );

  return (
    <article className="py-12 sm:py-16">
      <JsonLd data={caseStudyStructuredData} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <div style={{ "--enter-delay": "0ms" } as React.CSSProperties} className="enter mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-slate-900/60 px-3.5 py-2 max-lg:min-h-11 font-mono text-xs text-slate-200 backdrop-blur-md transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-300"
            >
              <ArrowLeftIcon className="size-3.5 text-cyan-400" />
              <span>{t("back")}</span>
            </Link>
          </div>

          <header className="glass-card relative mb-10 overflow-hidden rounded-3xl p-6 transition-colors duration-200 hover:border-emerald-500/40 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-cyan-500/20 via-indigo-500/15 to-transparent blur-3xl"
            />

            <div style={{ "--enter-delay": "60ms" } as React.CSSProperties} className="enter relative mb-4 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/15 px-2.5 py-1 text-cyan-300">
                <TerminalIcon className="size-3.5" />
                <span>{t("caseStudy")}</span>
              </span>

              {frontmatter.date && (
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <CalendarIcon className="size-3.5 text-indigo-400" />
                  <span>{frontmatter.date}</span>
                </span>
              )}

              {frontmatter.role && (
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <UserCheckIcon className="size-3.5 text-emerald-400" />
                  <span>{frontmatter.role}</span>
                </span>
              )}
            </div>

            <div style={{ "--enter-delay": "120ms" } as React.CSSProperties} className="enter-slide">
              <h1 className="relative text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {frontmatter.title}
              </h1>
            </div>

            {!isFlagship && frontmatter.summary && (
              <p style={{ "--enter-delay": "180ms" } as React.CSSProperties} className="enter-slide relative mt-4 text-base leading-relaxed text-slate-300">
                {frontmatter.summary}
              </p>
            )}

            {isFlagship ? (
              <>
                <div className="relative mt-6 border-t border-slate-800/80 pt-5">
                  <ProjectBrief brief={flagshipProject.brief} />
                </div>
                <nav aria-label={t("onThisPage")} className="relative mt-6 border-t border-slate-800/80 pt-4">
                  <ul className="flex flex-wrap gap-x-5 font-mono text-xs">
                    {tableOfContents.map((entry) => (
                      <li key={entry.id}>
                        <a
                          href={`#${entry.id}`}
                          className="inline-flex min-h-8 max-lg:min-h-11 items-center text-cyan-400 hover:text-emerald-300 hover:underline"
                        >
                          {entry.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </>
            ) : (
              resources
            )}
          </header>
        </div>

        {slug === "doc-scan" && <DocScanDemo />}
        {slug === "porcitech" && (
          <>
            <div id="como-funciona" className="scroll-mt-20">
              <PorciTechFlow />
            </div>
            <div id="la-app" className="scroll-mt-20">
              <PorciTechShots />
            </div>
          </>
        )}

        <div className="max-w-none">
          <MDXRemote source={content} components={mdxComponents} />
        </div>

        {isFlagship && (
          <section id="codigo" aria-labelledby="codigo-titulo" className="glass-card mt-12 scroll-mt-20 rounded-3xl p-6 sm:p-8">
            <h2 id="codigo-titulo" className="text-2xl font-bold tracking-tight text-white">
              {t("codeHeading")}
            </h2>
            {resources}
          </section>
        )}

        <Reveal>
          <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 sm:flex-row sm:items-center">
            <Link
              href="/"
              className="inline-flex max-lg:min-h-11 items-center gap-2 font-mono text-xs text-cyan-400 transition-colors duration-200 hover:text-emerald-300 hover:underline"
            >
              <ArrowLeftIcon className="size-3.5" />
              <span>{t("return")}</span>
            </Link>

            <Link
              href="/#contacto"
              className="inline-flex items-center gap-1.5 max-lg:min-h-11 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
            >
              <span>{t("discuss")}</span>
              <ArrowUpRightIcon className="size-3.5" />
            </Link>
          </footer>
        </Reveal>
      </div>
    </article>
  );
}

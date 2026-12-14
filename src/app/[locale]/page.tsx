import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { alternatesFor } from "@/i18n/alternates";
import { HeroSection } from "@/components/sections/HeroSection";
import { FlagshipProjectSection } from "@/components/sections/FlagshipProjectSection";
import { ProjectsGridSection } from "@/components/sections/ProjectsGridSection";
import { AboutAndCredentialsSection } from "@/components/sections/AboutAndCredentialsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ContactSection } from "@/components/sections/ContactSection";

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex w-full max-w-6xl items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      <span className="absolute size-1.5 rotate-45 border border-emerald-400/50 bg-slate-950" />
    </div>
  );
}

// ~/lab (LabSection) está oculto hasta tener 2 o 3 repositorios que mostrar.
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return { alternates: alternatesFor("/", (await params).locale) };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);

  return (
    <div className="flex flex-col">
      <HeroSection />
      <SectionDivider />
      <FlagshipProjectSection />
      <SectionDivider />
      <ProjectsGridSection />
      <SectionDivider />
      <AboutAndCredentialsSection />
      <SectionDivider />
      <TechStackSection />
      <SectionDivider />
      <ContactSection />
    </div>
  );
}

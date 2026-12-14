import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Analytics } from "@vercel/analytics/next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GlobalBackdrop } from "@/components/motion/GlobalBackdrop";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PortfolioChatWidget } from "@/components/chat/PortfolioChatWidget";
import { JsonLd } from "@/components/seo/JsonLd";
import { ClickTracker } from "@/components/analytics/ClickTracker";
import { CONTACT } from "@/data/contact";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://santiagoavirama.dev"),
  title: {
    default:
      "Santiago Avirama — Desarrollador Full Stack End-to-End | Arquitecturas Web, IA y Seguridad",
    template: "%s | Santiago Avirama",
  },
  description:
    "Portafolio de ingeniería de software y casos de estudio técnicos de Santiago Avirama. Arquitecturas web, sistemas distribuidos, visión artificial y seguridad desde el diseño.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Santiago Avirama",
    "DevAvirama",
    "Desarrollador Full Stack",
    "Next.js App Router",
    "TypeScript",
    "Python",
    "FastAPI",
    "Django",
    "PostgreSQL",
    "Docker",
    "Arquitectura Hexagonal",
    "Clean Architecture",
    "Visión Artificial",
    "YOLOv8",
    "Auditor Interno ISO 27001",
    "Ciberseguridad",
    "Popayán",
    "Colombia",
  ],
  authors: [{ name: "Santiago Avirama", url: "https://santiagoavirama.dev" }],
  creator: "Santiago Avirama",
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://santiagoavirama.dev",
    siteName: "santiagoavirama.dev",
    title:
      "Santiago Avirama — Desarrollador Full Stack End-to-End | Arquitecturas Web, IA y Seguridad",
    description:
      "Casos de estudio de ingeniería de software: Ecosistema PorciTech, doc-scan-monorepo, arquitecturas hexagonales, visión artificial y seguridad desde el diseño.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santiago Avirama — Desarrollador Full Stack End-to-End",
    description:
      "Arquitecturas Web, Sistemas Distribuidos, Visión Artificial y Seguridad desde el Diseño.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const rootStructuredData: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://santiagoavirama.dev/#person",
      name: "Santiago Avirama",
      url: "https://santiagoavirama.dev",
      jobTitle: "Desarrollador Full Stack End-to-End",
      sameAs: [CONTACT.github, CONTACT.linkedin],
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Servicio Nacional de Aprendizaje (SENA)",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Popayán",
        addressRegion: "Cauca",
        addressCountry: "Colombia",
      },
      knowsAbout: [
        "Next.js",
        "TypeScript",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Docker",
        "Linux",
        "Computer Vision",
        "ISO/IEC 27001:2022",
        "Cybersecurity",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://santiagoavirama.dev/#website",
      name: "Santiago Avirama — Portafolio de Ingeniería de Software",
      url: "https://santiagoavirama.dev",
      inLanguage: "es-CO",
      publisher: {
        "@id": "https://santiagoavirama.dev/#person",
      },
    },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`dark ${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body className="relative flex min-h-screen flex-col bg-slate-950 font-sans text-slate-100 antialiased">
        <NextIntlClientProvider>
        <JsonLd data={rootStructuredData} />
          <GlobalBackdrop />
          <Navbar />
          <main id="contenido-principal" className="relative z-10 w-full min-w-0 flex-1 overflow-x-clip">
            {children}
          </main>
          <Footer />
          <PortfolioChatWidget />
        <ClickTracker />
        <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

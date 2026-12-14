import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { localizedPath } from "@/i18n/alternates";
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

const BASE_URL = "https://santiagoavirama.dev";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return { metadataBase: new URL(BASE_URL) };
  const t = await getTranslations({ locale, namespace: "Seo" });

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: t("title"),
      template: "%s | Santiago Avirama",
    },
    description: t("description"),
    keywords: [
      "Santiago Avirama",
      "DevAvirama",
      t("developer"),
      "Next.js App Router",
      "TypeScript",
      "Python",
      "FastAPI",
      "Django",
      "PostgreSQL",
      "Docker",
      t("hexagonal"),
      "Clean Architecture",
      t("vision"),
      "YOLOv8",
      t("auditor"),
      t("cybersecurity"),
      "Popayán",
      "Colombia",
    ],
    authors: [{ name: "Santiago Avirama", url: BASE_URL }],
    creator: "Santiago Avirama",
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "es_CO",
      url: `${BASE_URL}${localizedPath("/", locale)}`,
      siteName: "santiagoavirama.dev",
      title: t("title"),
      description: t("ogDescription"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("shortTitle"),
      description: t("twitterDescription"),
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

async function getRootStructuredData(locale: string): Promise<Record<string, unknown>> {
  const t = await getTranslations({ locale, namespace: "Seo" });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${BASE_URL}/#person`,
        name: "Santiago Avirama",
        url: BASE_URL,
        jobTitle: t("jobTitle"),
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
        "@id": `${BASE_URL}/#website`,
        name: t("siteName"),
        url: BASE_URL,
        inLanguage: locale === "en" ? "en" : "es-CO",
        publisher: {
          "@id": `${BASE_URL}/#person`,
        },
      },
    ],
  };
}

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
        <JsonLd data={await getRootStructuredData(locale)} />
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

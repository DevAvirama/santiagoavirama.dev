import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  localeDetection: false,
  // `hreflang` sale de los metadatos y del sitemap, no de cabeceras.
  alternateLinks: false,
});

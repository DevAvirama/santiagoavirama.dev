/** URL de una ruta en el idioma dado: el español no lleva prefijo. */
export function localizedPath(path: string, locale: string): string {
  if (locale !== "en") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** Canónica y `hreflang` de una ruta escrita sin prefijo de idioma. */
export function alternatesFor(path: string, locale: string) {
  return {
    canonical: localizedPath(path, locale),
    languages: {
      es: path,
      en: localizedPath(path, "en"),
      "x-default": path,
    },
  };
}

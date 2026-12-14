import type { MetadataRoute } from "next";
import { localizedPath } from "@/i18n/alternates";
import { getAllProjectSlugs } from "@/lib/mdx";

const BASE_URL = "https://santiagoavirama.dev";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllProjectSlugs();
  const now = new Date();

  const paths = ["/", ...slugs.map((slug) => `/proyectos/${slug}`)];
  const absolute = (path: string) => (path === "/" ? BASE_URL : `${BASE_URL}${path}`);

  return paths.flatMap((path) => {
    const languages = { es: absolute(path), en: absolute(localizedPath(path, "en")) };

    return Object.values(languages).map((url) => ({
      url,
      lastModified: now,
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1.0 : 0.8,
      alternates: { languages },
    }));
  });
}

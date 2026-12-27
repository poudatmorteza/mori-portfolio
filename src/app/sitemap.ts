import type { MetadataRoute } from "next";
import { siteUrl } from "@/site.config";
import { projects } from "@/lib/projects";

export const dynamic = "force-static";

const lastModified = new Date("2026-12-27");

function languages(path: string) {
  const suffix = path === "/" ? "/" : path;
  const isHome = suffix === "/";
  return {
    en: `${siteUrl}/en${isHome ? "/" : suffix}`,
    de: `${siteUrl}/de${isHome ? "/" : suffix}`,
    "x-default": isHome ? `${siteUrl}/` : `${siteUrl}/en${suffix}`,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/impressum/", "/datenschutz/", ...projects.map((p) => `/projects/${p.slug}/`)];
  const localeEntries = paths.flatMap((path) =>
    (["en", "de"] as const).map((locale) => ({
      url: `${siteUrl}/${locale}${path === "/" ? "/" : path}`,
      lastModified,
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 0.9 : path.startsWith("/projects/") ? 0.7 : 0.3,
      alternates: { languages: languages(path) },
    })),
  );
  return [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: languages("/") },
    },
    ...localeEntries,
  ];
}

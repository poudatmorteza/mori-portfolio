import type { Metadata } from "next";
import { siteConfig, siteUrl } from "@/site.config";
import { getMessages, type Locale } from "./i18n";

export const ogImage = {
  url: `${siteUrl}/og.png`,
  width: 1200,
  height: 630,
  alt: "Morteza Poudat – Python and web developer, websites, data extraction, automation",
};

export function absUrl(path: string) {
  if (!path || path === "/") return `${siteUrl}/`;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function languageAlternates(path: string) {
  const suffix = !path || path === "/" ? "/" : path;
  const isHome = suffix === "/";
  return {
    en: absUrl(`/en${isHome ? "/" : suffix}`),
    de: absUrl(`/de${isHome ? "/" : suffix}`),
    "x-default": isHome ? absUrl("/") : absUrl(`/en${suffix}`),
  };
}

type PageMetaOpts = { title?: string; description?: string; index?: boolean };

export function pageMeta(locale: Locale, path: string, titleOrOpts?: string | PageMetaOpts, description?: string): Metadata {
  const opts: PageMetaOpts = typeof titleOrOpts === "string" ? { title: titleOrOpts, description } : titleOrOpts ?? {};
  const m = getMessages(locale);
  const t = opts.title ? `${opts.title} – ${siteConfig.name}` : m.meta.title;
  const d = opts.description ?? m.meta.description;
  const canonical = absUrl(`/${locale}${path === "/" ? "/" : path}`);
  const index = opts.index !== false;
  return {
    metadataBase: new URL(`${siteUrl}/`),
    title: t,
    description: d,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: absUrl("/") }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    keywords: m.meta.keywords,
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical, languages: languageAlternates(path) },
    openGraph: {
      title: t,
      description: d,
      url: canonical,
      type: "website",
      siteName: `${siteConfig.name} – Portfolio`,
      locale: locale === "de" ? "de_DE" : "en_US",
      alternateLocale: locale === "de" ? ["en_US"] : ["de_DE"],
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: t, description: d, images: [{ url: ogImage.url, alt: ogImage.alt }] },
  };
}

export function rootMeta(): Metadata {
  const title = "Morteza Poudat – Portfolio | Deutsch / English";
  const description =
    "Portfolio of Morteza Poudat, Python developer and data engineer in Düsseldorf. Choose Deutsch or English for digitisation, data pipelines, automation and web development.";
  return {
    metadataBase: new URL(`${siteUrl}/`),
    title,
    description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: absUrl("/") }],
    robots: { index: true, follow: true },
    alternates: { canonical: absUrl("/"), languages: languageAlternates("/") },
    openGraph: {
      title,
      description,
      url: absUrl("/"),
      type: "website",
      siteName: `${siteConfig.name} – Portfolio`,
      locale: "en_US",
      alternateLocale: ["de_DE"],
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: ogImage.url, alt: ogImage.alt }] },
  };
}

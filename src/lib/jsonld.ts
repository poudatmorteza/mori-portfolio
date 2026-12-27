import { siteConfig, siteUrl, sameAs } from "@/site.config";
import { getMessages, type Locale } from "./i18n";
import { absUrl } from "./meta";

export function jsonLdHtml(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

export function personNode(locale: Locale) {
  const m = getMessages(locale);
  return {
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    url: absUrl(`/${locale}/`),
    email: siteConfig.email,
    jobTitle: siteConfig.jobTitle[locale],
    description: m.meta.description,
    image: `${siteUrl}/og.png`,
    knowsLanguage: ["de", "en"],
    knowsAbout: m.meta.knowsAbout,
    sameAs,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.impressum.street,
      addressLocality: "Düsseldorf",
      postalCode: "40476",
      addressCountry: "DE",
    },
    homeLocation: { "@type": "Place", name: "Düsseldorf, Germany" },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: `${siteConfig.name} – Portfolio`,
    url: absUrl("/"),
    inLanguage: ["de", "en"],
    publisher: { "@id": personId },
    author: { "@id": personId },
  };
}

export function webPageNode(locale: Locale, path: string, name: string, description: string) {
  const url = absUrl(`/${locale}${path === "/" ? "/" : path}`);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale,
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    author: { "@id": personId },
  };
}

export function siteGraph(locale: Locale, path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(locale), websiteNode(), webPageNode(locale, path, name, description)],
  };
}

export function rootGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode("en"),
      websiteNode(),
      {
        "@type": "WebPage",
        "@id": `${absUrl("/")}#webpage`,
        url: absUrl("/"),
        name: "Morteza Poudat – Portfolio",
        description: "Language selection for the bilingual portfolio of Morteza Poudat in Düsseldorf, Germany.",
        inLanguage: ["de", "en"],
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
      },
    ],
  };
}

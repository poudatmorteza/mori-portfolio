import { readFileSync, existsSync } from "fs";
import { join } from "path";

const root = process.cwd();
const out = join(root, "out");
const origin = "https://poudatmorteza.github.io/mori-portfolio";
const errors = [];
const fail = (msg) => errors.push(msg);

if (!existsSync(out)) fail("Missing out/. Run NEXT_PUBLIC_BASE_PATH=/mori-portfolio pnpm build first.");

const read = (rel) => {
  const path = join(out, rel);
  if (!existsSync(path)) {
    fail(`Missing ${rel}`);
    return "";
  }
  return readFileSync(path, "utf8");
};

const attr = (html, re) => {
  const m = html.match(re);
  return m ? m[1] : "";
};
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

const pages = [
  { file: "index.html", canonical: `${origin}/`, lang: "en", index: true, xDefault: `${origin}/` },
  { file: "en/index.html", canonical: `${origin}/en/`, lang: "en", index: true, xDefault: `${origin}/` },
  { file: "de/index.html", canonical: `${origin}/de/`, lang: "de", index: true, xDefault: `${origin}/` },
  { file: "en/impressum/index.html", canonical: `${origin}/en/impressum/`, lang: "en", index: true, xDefault: `${origin}/en/impressum/` },
  { file: "de/impressum/index.html", canonical: `${origin}/de/impressum/`, lang: "de", index: true, xDefault: `${origin}/en/impressum/` },
  { file: "en/datenschutz/index.html", canonical: `${origin}/en/datenschutz/`, lang: "en", index: true, xDefault: `${origin}/en/datenschutz/` },
  { file: "de/datenschutz/index.html", canonical: `${origin}/de/datenschutz/`, lang: "de", index: true, xDefault: `${origin}/en/datenschutz/` },
  { file: "en/projects/pdf-digitisation/index.html", canonical: `${origin}/en/projects/pdf-digitisation/`, lang: "en", index: true, xDefault: `${origin}/en/projects/pdf-digitisation/` },
  { file: "de/projects/ario-barber/index.html", canonical: `${origin}/de/projects/ario-barber/`, lang: "de", index: true, xDefault: `${origin}/en/projects/ario-barber/` },
  { file: "en/projects/profis-barbershop/index.html", canonical: `${origin}/en/projects/ario-barber/`, lang: "en", index: false },
];

const titles = new Set();
for (const page of pages) {
  const html = read(page.file);
  if (!html) continue;
  const title = attr(html, /<title>([^<]*)<\/title>/);
  const description = attr(html, /<meta name="description" content="([^"]*)"/);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const robots = attr(html, /<meta name="robots" content="([^"]*)"/);
  const lang = attr(html, /<html[^>]* lang="([^"]+)"/);
  const h1 = all(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/g);
  const hreflang = all(html, /<link rel="alternate" hrefLang="([^"]+)"/g);
  const xDefault = attr(html, /<link rel="alternate" hrefLang="x-default" href="([^"]*)"/);
  const expectedDefault = page.xDefault;
  if (!title) fail(`${page.file}: missing title`);
  if (page.index && titles.has(title)) fail(`${page.file}: duplicate title ${title}`);
  if (title) titles.add(title);
  if (page.index && (!description || description.length < 50 || description.length > 320)) fail(`${page.file}: description length ${description.length}`);
  if (canonical !== page.canonical) fail(`${page.file}: canonical ${canonical} expected ${page.canonical}`);
  if (lang !== page.lang) fail(`${page.file}: html lang ${lang}`);
  if (page.index && h1.length !== 1) fail(`${page.file}: expected one h1, found ${h1.length}`);
  for (const code of ["en", "de", "x-default"]) if (!hreflang.includes(code)) fail(`${page.file}: missing hreflang ${code}`);
  if (page.index && xDefault !== expectedDefault) fail(`${page.file}: x-default ${xDefault} expected ${expectedDefault}`);
  if (page.index && /noindex/.test(robots)) fail(`${page.file}: unexpected noindex (${robots})`);
  if (!page.index && !/noindex/.test(robots)) fail(`${page.file}: alias should be noindex`);
  if (page.index && !html.includes("application/ld+json")) fail(`${page.file}: missing JSON-LD`);
  if (page.index && !html.includes('"@type":"Person"') && !html.includes('"@type": "Person"')) fail(`${page.file}: JSON-LD missing Person`);
  if (page.index && !html.includes("WebSite")) fail(`${page.file}: JSON-LD missing WebSite`);
  if (page.index && !html.includes("WebPage")) fail(`${page.file}: JSON-LD missing WebPage`);
  if (page.index && html.includes("location.replace")) fail(`${page.file}: crawler-hostile location.replace`);
  if (/http-equiv="refresh"/.test(html) && page.index) fail(`${page.file}: meta refresh on an indexable page`);
  if (!html.includes("og:title") || !html.includes("twitter:card")) fail(`${page.file}: missing social tags`);
  if (/\b(EDA|StahlDat|MatGlobe|Copper-Key|Time Tracker|Grok Bot|MT4|MT5)\b/.test(html)) fail(`${page.file}: forbidden name in HTML`);
  if (/open to work/i.test(html)) fail(`${page.file}: job-seeking phrase`);
}

const robots = read("robots.txt");
if (robots && !robots.includes(`Sitemap: ${origin}/sitemap.xml`)) fail("robots.txt sitemap URL");
if (robots && /disallow:\s*\/\s*$/im.test(robots)) fail("robots.txt disallows the site");

const sitemap = read("sitemap.xml");
if (sitemap) {
  const locs = all(sitemap, /<loc>([^<]+)<\/loc>/g);
  if (!locs.includes(`${origin}/`) || !locs.includes(`${origin}/en/`) || !locs.includes(`${origin}/de/`)) fail("sitemap missing root or language homes");
  if (locs.some((u) => !u.startsWith(`${origin}/`))) fail("sitemap contains a non-live URL");
  if (!sitemap.includes('hreflang="x-default"')) fail("sitemap missing x-default");
  if (locs.some((u) => u.includes("profis-barbershop"))) fail("sitemap includes alias URL");
}

const en = read("en/index.html");
const de = read("de/index.html");
if (en && de) {
  const enTitle = attr(en, /<title>([^<]*)<\/title>/);
  const deTitle = attr(de, /<title>([^<]*)<\/title>/);
  if (enTitle && enTitle === deTitle) fail("EN and DE home titles are identical");
  if (!en.includes("https://www.linkedin.com/in/morteza-poudat-2313a399")) fail("LinkedIn missing from EN home");
  if (!en.includes("Düsseldorf") || !de.includes("Düsseldorf")) fail("Düsseldorf missing from home pages");
  if (!en.includes('href="/mori-portfolio/de/"') || !de.includes('href="/mori-portfolio/en/"')) fail("language switch links missing base path");
}

if (errors.length) {
  console.error("SEO checks failed:\n" + errors.map((e) => `- ${e}`).join("\n"));
  process.exit(1);
}
console.log(`SEO checks passed (${pages.length} pages, sitemap, robots).`);

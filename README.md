# Morteza Poudat – Portfolio

Bilingual technical portfolio (German `/de/`, English `/en/`) for Morteza Poudat, Python developer and data engineer in Düsseldorf.

**Live site:** https://poudatmorteza.github.io/mori-portfolio/

The site is a static Next.js export, deployed to GitHub Pages from `main` by `.github/workflows/pages.yml` under the `/mori-portfolio` base path.

## Pages

- `/` language chooser (indexable, with links to both languages)
- `/de/` and `/en/` home
- `/de/projects/…` and `/en/projects/…`
- `/de/impressum/`, `/en/impressum/`, `/de/datenschutz/`, `/en/datenschutz/`
- `/robots.txt` and `/sitemap.xml` (absolute `https://poudatmorteza.github.io/mori-portfolio/…` URLs)

## Local checks

```bash
pnpm install
pnpm check:words && pnpm check:todo && pnpm lint
NEXT_PUBLIC_BASE_PATH=/mori-portfolio pnpm build
pnpm check:seo
pnpm serve
```

`pnpm check:seo` reads the static `out/` export and checks titles, descriptions, canonical URLs, hreflang, JSON-LD, robots and the sitemap.

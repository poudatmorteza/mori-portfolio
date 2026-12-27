import { getMessages, locales, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { siteGraph } from "@/lib/jsonld";
import { projects, projectSlugAliases, resolveProjectSlug } from "@/lib/projects";
import { p } from "@/lib/path";
import JsonLd from "@/components/JsonLd";
import ProjectArt from "@/components/ProjectArt";
type Props = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  const slugs = [...projects.map((pr) => pr.slug), ...Object.keys(projectSlugAliases)];
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}
const item = (l: Locale, s: string) => getMessages(l).projects.items[s as keyof ReturnType<typeof getMessages>["projects"]["items"]];
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const canonical = resolveProjectSlug(slug);
  const t = item(locale, canonical);
  return pageMeta(locale, `/projects/${canonical}/`, { title: t.t, description: t.d, index: slug === canonical });
}
export default async function Project({ params }: Props) {
  const { locale, slug } = await params;
  const canonical = resolveProjectSlug(slug);
  if (slug !== canonical) {
    const href = p(`/${locale}/projects/${canonical}/`);
    return (
      <article className="mx-auto max-w-3xl px-5 py-16">
        <meta httpEquiv="refresh" content={`0;url=${href}`} />
        <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(href)})` }} />
        <h1 className="text-2xl font-bold">{item(locale, canonical).t}</h1>
        <p className="mt-4 text-slate-700">
          <a href={href} className="font-semibold text-accent hover:underline">→ {item(locale, canonical).t}</a>
        </p>
      </article>
    );
  }
  const m = getMessages(locale); const pr = projects.find((x) => x.slug === canonical)!; const t = item(locale, canonical);
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={siteGraph(locale, `/projects/${canonical}/`, t.t, t.d)} />
      <a href={p(`/${locale}/#projects`)} className="text-sm font-semibold text-accent hover:underline">← {m.projects.back}</a>
      <h1 className="mt-6 text-3xl font-bold">{t.t}</h1>
      <span className={`mt-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${pr.status === "live" ? "bg-teal-100 text-teal-900" : pr.status === "prototype" ? "bg-sky-100 text-sky-900" : pr.status === "done" ? "bg-slate-100 text-slate-800" : "bg-amber-100 text-amber-900"}`}>{pr.status === "live" ? m.projects.live : pr.status === "prototype" ? m.projects.prototype : pr.status === "done" ? m.projects.done : m.projects.soon}</span>
      {pr.phones ? (
        <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
          {pr.phones.map((src, i) => <img key={src} src={p(src)} alt={`${m.projects.shotAlt} ${i + 1}: ${t.t}`} width={390} height={844} className="w-full rounded-xl border border-slate-200 shadow-sm" />)}
        </div>
      ) : pr.image ? (
        <div className="mt-8 flex items-start gap-4">
          <img src={p(pr.image.desktop)} alt={`${m.projects.shotAlt} (Desktop): ${t.t}`} width={1200} height={750} className="min-w-0 flex-[3] rounded-xl border border-slate-200 shadow-sm" />
          <img src={p(pr.image.phone)} alt={`${m.projects.shotAlt} (Mobile): ${t.t}`} width={390} height={844} className="min-w-0 flex-1 rounded-xl border border-slate-200 shadow-sm" />
        </div>
      ) : <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200"><ProjectArt hue={pr.hue} slug={pr.slug} className="h-auto aspect-[400/180]" /></div>}
      <p className="mt-8 text-lg text-slate-700">{t.d}</p>
      {"long" in t && t.long && <div className="mt-6 space-y-4 text-slate-700">{(t.long as string[]).map((x) => <p key={x}>{x}</p>)}</div>}
      {pr.live && <a href={pr.live} target="_blank" rel="noopener" className="mt-6 inline-block rounded-lg bg-accent px-5 py-2.5 font-semibold text-white hover:bg-accent-dark">{m.projects.visit} ↗</a>}
      <ul className="mt-6 flex flex-wrap gap-2">{pr.tags.map((g) => <li key={g} className="rounded bg-slate-100 px-2 py-0.5 text-sm text-slate-700">{g}</li>)}</ul>
    </article>
  );
}

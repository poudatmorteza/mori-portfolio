import { rootMeta } from "@/lib/meta";
import { rootGraph } from "@/lib/jsonld";
import JsonLd from "@/components/JsonLd";

export const metadata = rootMeta();

export default function Root() {
  return (
    <main className="min-h-screen grid place-items-center p-8">
      <JsonLd data={rootGraph()} />
      <div className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-800">Düsseldorf, Germany</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Morteza Poudat</h1>
        <p className="mt-4 text-lg text-slate-700">
          Python developer and data engineer. Technical portfolio and freelance engineering services: PDF/OCR and VLM digitisation, data pipelines, process automation and web development.
        </p>
        <p className="mt-3 text-slate-600" lang="de">
          Python-Entwickler und Data Engineer. Technisches Portfolio und freiberufliche Engineering-Leistungen: PDF/OCR- und VLM-Digitalisierung, Datenpipelines, Prozessautomatisierung und Webentwicklung.
        </p>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-4 text-lg">
          <a className="rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800" href="./de/" lang="de" hrefLang="de">
            Deutsch
          </a>
          <a className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-800 hover:border-teal-700 hover:text-teal-800" href="./en/" lang="en" hrefLang="en">
            English
          </a>
        </p>
      </div>
    </main>
  );
}

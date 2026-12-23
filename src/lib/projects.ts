export type Project = { slug: string; tags: string[]; live?: string; status: "soon" | "live" | "prototype" | "done"; hue: number; image?: { desktop: string; phone: string }; phones?: string[] };
/** Old public slugs → current slug (static-export friendly redirects). */
export const projectSlugAliases: Record<string, string> = {
  "profis-barbershop": "ario-barber",
};
export const resolveProjectSlug = (slug: string) => projectSlugAliases[slug] ?? slug;
export const projects: Project[] = [
  { slug: "agent-hub", tags: ["AI Agents", "Cursor", "RSI", "Tool calling"], status: "done", hue: 168 },
  { slug: "pdf-digitisation", tags: ["Python", "PyMuPDF", "PaddleOCR", "vLLM", "JSON"], status: "done", hue: 280 },
  { slug: "ario-barber", tags: ["Next.js", "TypeScript", "PostgreSQL", "Docker"], status: "live", live: "https://ariobarber.de", hue: 200,
    phones: ["/images/projects/profis-carousel.webp", "/images/projects/profis-slot.webp", "/images/projects/profis-confirmed.webp"] },
  { slug: "nilughorbani", tags: ["HTML", "CSS", "JavaScript", "DE/EN", "SEO"], status: "live", live: "https://nilughorbani.com/", hue: 20,
    image: { desktop: "/images/projects/nilughorbani-desktop.webp", phone: "/images/projects/nilughorbani-phone.webp" } },
];

export type Stage = { title: string; tools: string[]; where: string };

export const stages: Stage[] = [
  { title: "Research & flows", tools: ["Excalidraw", "Mermaid"], where: "research/" },
  {
    title: "Inspect references",
    tools: ["dembrandt", "Wappalyzer rules", "Firecrawl", "SingleFile"],
    where: "tools/inspect",
  },
  {
    title: "Fonts, color & style",
    tools: ["Geist", "Fontsource", "Tailwind CSS"],
    where: "apps/web/src/app/globals.css",
  },
  { title: "UI / UX", tools: ["shadcn/ui", "Radix", "Motion"], where: "apps/web/src/components" },
  {
    title: "Full-stack build",
    tools: ["Next.js", "Supabase", "Drizzle", "Better Auth"],
    where: "apps/web",
  },
  {
    title: "QA & bug fixing",
    tools: ["Biome", "Vitest", "Playwright", "Lighthouse", "Sentry"],
    where: "apps/web/e2e",
  },
  {
    title: "Security",
    tools: ["Gitleaks", "Trivy", "OWASP ZAP", "OWASP Cheat Sheets"],
    where: ".github/workflows",
  },
  {
    title: "Handover",
    tools: ["Starlight docs", "Slidev deck (PDF/PPTX)"],
    where: "apps/docs, apps/slides",
  },
];

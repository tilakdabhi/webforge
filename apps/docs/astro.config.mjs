// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import mermaid from "astro-mermaid";

export default defineConfig({
  integrations: [
    // Mermaid must come before Starlight so ```mermaid blocks render as diagrams.
    mermaid({ theme: "default", autoTheme: true }),
    starlight({
      title: "WebForge Handover",
      sidebar: [
        { label: "Guides", items: [{ autogenerate: { directory: "guides" } }] },
        { label: "Handover", items: [{ autogenerate: { directory: "handover" } }] },
      ],
    }),
  ],
});

# WebForge

One repo for the whole website workflow: **research → inspect → design → build → test → secure → hand over**.
Every tool is installed as a package or CI step, so they all work on the same project.

```
apps/
  web/      Main website: Next.js 16, Tailwind CSS 4, shadcn/ui, Motion, Geist font,
            Supabase (Postgres) + Drizzle ORM, Better Auth, Sentry
  docs/     Handover docs site: Astro Starlight with Mermaid diagrams
  slides/   Handover deck: Slidev, exports to PDF and PPTX
tools/
  inspect/  Reverse engineering reference sites: dembrandt, Firecrawl, monolith (+ MCP servers in .mcp.json)
research/   Excalidraw sketches and Mermaid user flows
.github/    CI (Biome, Vitest, Playwright, Lighthouse) and Security (Gitleaks, Trivy, OWASP ZAP)
```

## Quick start

```bash
corepack enable                     # gives you pnpm
pnpm install
cp apps/web/.env.example apps/web/.env.local   # fill in Supabase + auth values
pnpm db:push                        # create tables in Supabase
pnpm dev                            # web :3000 · docs :4321 · slides :3030
```

## Every command

| Stage                    | Tool(s)                                                                                                                                                                                                                                                                                                                                      | Command                                                                              |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Research & flows         | [Excalidraw](https://github.com/excalidraw/excalidraw), [Mermaid](https://github.com/mermaid-js/mermaid)                                                                                                                                                                                                                                     | see `research/README.md`                                                             |
| Inspect a reference site | [dembrandt](https://github.com/dembrandt/dembrandt), [Firecrawl](https://github.com/firecrawl/firecrawl), [monolith](https://github.com/Y2Z/monolith), [httpx](https://github.com/projectdiscovery/httpx), [mitmproxy](https://github.com/mitmproxy/mitmproxy), [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | `pnpm inspect:tokens <url>` · `pnpm inspect:crawl <url>` · `pnpm inspect:save <url>` |
| Fonts, color, style      | [Geist](https://github.com/vercel/geist-font), [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) (OKLCH tokens)                                                                                                                                                                                                                    | edit `apps/web/src/app/globals.css`                                                  |
| UI / UX                  | [shadcn/ui](https://github.com/shadcn-ui/ui), [Radix](https://github.com/radix-ui/primitives), [Motion](https://github.com/motiondivision/motion)                                                                                                                                                                                            | `cd apps/web && pnpm dlx shadcn@latest add dialog`                                   |
| Build                    | [Next.js](https://github.com/vercel/next.js), [Supabase](https://github.com/supabase/supabase), [Drizzle](https://github.com/drizzle-team/drizzle-orm), [Better Auth](https://github.com/better-auth/better-auth)                                                                                                                            | `pnpm dev` · `pnpm build`                                                            |
| Lint & format            | [Biome](https://github.com/biomejs/biome)                                                                                                                                                                                                                                                                                                    | `pnpm lint` · `pnpm format`                                                          |
| Unit tests               | [Vitest](https://github.com/vitest-dev/vitest) + Testing Library                                                                                                                                                                                                                                                                             | `pnpm test`                                                                          |
| End-to-end tests         | [Playwright](https://github.com/microsoft/playwright) (desktop + mobile)                                                                                                                                                                                                                                                                     | `pnpm test:e2e`                                                                      |
| Performance & a11y       | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)                                                                                                                                                                                                                                                                               | `pnpm lighthouse`                                                                    |
| Error monitoring         | [Sentry](https://github.com/getsentry/sentry)                                                                                                                                                                                                                                                                                                | set `NEXT_PUBLIC_SENTRY_DSN`                                                         |
| Security                 | [Gitleaks](https://github.com/gitleaks/gitleaks), [Trivy](https://github.com/aquasecurity/trivy), [OWASP ZAP](https://github.com/zaproxy/zaproxy), [OWASP Cheat Sheets](https://github.com/OWASP/CheatSheetSeries), security headers in `next.config.ts`                                                                                     | runs in GitHub Actions on every push                                                 |
| Handover docs            | [Starlight](https://github.com/withastro/starlight)                                                                                                                                                                                                                                                                                          | `pnpm --filter docs dev`                                                             |
| Handover deck            | [Slidev](https://github.com/slidevjs/slidev)                                                                                                                                                                                                                                                                                                 | `pnpm slides:export` (PDF + PPTX)                                                    |

## Reverse engineering: use responsibly

The `tools/inspect` tools are for learning and inspiration. Don't copy another site's branding,
images, text or code as-is. Check each site's terms and `robots.txt`, and only intercept traffic
or run security scans against sites you own or have permission to test.

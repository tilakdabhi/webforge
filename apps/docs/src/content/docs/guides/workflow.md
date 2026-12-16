---

title: Workflow
description: How the stages of the project flow into each other.
---

```mermaid
flowchart LR
  R[Research & flows<br/>Excalidraw · Mermaid] --> I[Inspect references<br/>tools/inspect]
  I --> D[Design tokens<br/>Tailwind theme · Geist]
  D --> U[UI<br/>shadcn/ui · Motion]
  U --> B[Build<br/>Next.js · Supabase · Drizzle · Better Auth]
  B --> Q[QA<br/>Biome · Vitest · Playwright · Lighthouse]
  Q --> S[Security<br/>Gitleaks · Trivy · ZAP]
  S --> H[Handover<br/>Starlight docs · Slidev deck]
```

| Stage                    | Where it lives                          | Command                       |
| ------------------------ | --------------------------------------- | ----------------------------- |
| Research & flows         | `research/` (Excalidraw files, Mermaid) | open in excalidraw.com        |
| Inspect a reference site | `tools/inspect`                         | `pnpm inspect:tokens <url>`   |
| Main website             | `apps/web`                              | `pnpm dev`                    |
| Unit tests               | `apps/web`                              | `pnpm test`                   |
| End-to-end tests         | `apps/web/e2e`                          | `pnpm test:e2e`               |
| Lint & format            | whole repo                              | `pnpm lint`                   |
| Performance audit        | `apps/web`                              | `pnpm lighthouse`             |
| Security scans           | `.github/workflows/security.yml`        | runs on every push            |
| Handover docs            | `apps/docs`                             | `pnpm --filter docs dev`      |
| Handover slides          | `apps/slides`                           | `pnpm --filter slides export` |

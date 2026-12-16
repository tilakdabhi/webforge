---

theme: seriph
title: WebForge — Project Handover
transition: slide-left
mdc: true
---

# Project Handover

Research → Design → Build → Test → Secure → Hand over

---

# Workflow

```mermaid
flowchart LR
  R[Research] --> D[Design] --> B[Build] --> Q[QA] --> S[Security] --> H[Handover]
```

---

# Tech stack

| Layer    | Tools                                                |
| -------- | ---------------------------------------------------- |
| Frontend | Next.js · Tailwind CSS · shadcn/ui · Motion · Geist  |
| Backend  | Supabase (Postgres) · Drizzle ORM · Better Auth      |
| QA       | Biome · Vitest · Playwright · Lighthouse CI · Sentry |
| Security | Gitleaks · Trivy · OWASP ZAP · OWASP Cheat Sheets    |
| Handover | Starlight docs · this Slidev deck                    |

---

# Quality & security status

- CI: lint, unit tests, e2e tests, Lighthouse — all green
- Secret scan (Gitleaks): no leaks
- Dependency scan (Trivy): no high/critical
- ZAP baseline on staging: see report

---

# Next steps

- Transfer repo and Supabase ownership
- Rotate secrets
- Docs site: `apps/docs`

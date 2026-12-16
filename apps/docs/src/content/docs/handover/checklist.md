---

title: Handover checklist
description: What to give the client or the next team.
---

- [ ] Repo access transferred, branch protection on `main`
- [ ] Environment variables documented (see `apps/web/.env.example`), secrets rotated
- [ ] Supabase project ownership transferred
- [ ] All CI checks green: lint, unit, e2e, Lighthouse, Gitleaks, Trivy, ZAP baseline
- [ ] OWASP cheat sheet review done (auth, sessions, input validation, headers)
- [ ] Handover deck exported: `pnpm --filter slides export` (PDF and PPTX)
- [ ] This docs site deployed

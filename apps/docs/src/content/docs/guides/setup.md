---

title: Local setup
description: Get the project running on a new machine.
---

1. Install Node.js 22+ and pnpm (`corepack enable`).
2. `pnpm install`
3. Copy `apps/web/.env.example` to `apps/web/.env.local` and fill in the Supabase and auth values.
4. `pnpm db:push` to create the database tables.
5. `pnpm dev` starts the website, docs and slides together.

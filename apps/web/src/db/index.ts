import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

// Supabase Postgres connection string (Project settings → Database → Connection string).
// `prepare: false` is required for Supabase's transaction pooler.
const client = postgres(process.env.DATABASE_URL ?? "postgres://localhost:5432/webforge", {
  prepare: false,
});

export const db = drizzle(client, { schema });

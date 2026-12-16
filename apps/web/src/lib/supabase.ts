import { createClient } from "@supabase/supabase-js";

// Supabase client for Storage, Realtime and Edge Functions.
// The database itself is accessed through Drizzle (src/db).
export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase env vars are missing, see .env.example");
  return createClient(url, key);
}

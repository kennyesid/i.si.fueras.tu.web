import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!env.isSupabaseConfigured) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY);
  }

  return cachedClient;
}

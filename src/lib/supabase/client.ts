import { getSupabaseClient } from "@/lib/dataBase/supabaseClient";

export function createClient() {
  return getSupabaseClient();
}

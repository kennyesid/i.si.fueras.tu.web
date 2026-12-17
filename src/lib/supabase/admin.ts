import { getSupabaseClient } from "@/lib/dataBase/supabaseClient";

export function createAdminClient() {
  return getSupabaseClient();
}

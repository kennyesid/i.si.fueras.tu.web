import { getSupabaseClient } from "@/lib/dataBase/supabaseClient";

export async function createServerSupabaseClient() {
  return getSupabaseClient();
}

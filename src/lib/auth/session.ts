import { getSupabaseClient } from "@/lib/dataBase/supabaseClient";

export async function getCurrentUser() {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

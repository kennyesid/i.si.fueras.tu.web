import { getSupabaseClient } from "@/lib/dataBase/supabaseClient";
import type { LoginCredentials } from "../types";

export class AuthService {
  static async signIn({ email, password }: LoginCredentials) {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { user: null, error: "Configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY para iniciar sesión." };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { user: data.user, error: error?.message ?? null };
  }

  static async signUp({ email, password }: LoginCredentials) {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { user: null, error: "Configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY para registrarte." };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { user: data.user, error: error?.message ?? null };
  }
}

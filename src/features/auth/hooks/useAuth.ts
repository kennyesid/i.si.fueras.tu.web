"use client";

import { useAuthStore } from "@/stores/auth.store";

export function useAuth() {
  const { userEmail, setUserEmail } = useAuthStore();
  return { userEmail, setUserEmail, isAuthenticated: Boolean(userEmail) };
}

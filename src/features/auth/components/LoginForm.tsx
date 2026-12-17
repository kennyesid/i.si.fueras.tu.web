"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import ButtonGeneric from "@/components/button/ButtonGeneric";
import { AuthService } from "../services/auth.service";
import { useAuth } from "../hooks/useAuth";

export function LoginForm() {
  const router = useRouter();
  const { setUserEmail } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await AuthService.signIn({ email, password });
    setLoading(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    setUserEmail(email);
    router.push("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Correo electrónico"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        label="Contraseña"
        type="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
      <ButtonGeneric type="submit" className="w-full" disabled={loading}>
        {loading ? "Ingresando..." : "Iniciar Sesión"}
      </ButtonGeneric>
    </form>
  );
}

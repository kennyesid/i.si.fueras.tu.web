import Link from "next/link";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { LoginForm } from "@/features/auth";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white px-6 py-8">
      <div>
        <Link href="/">
          <BrandLogo />
        </Link>
      </div>

      <div className="mx-auto w-full max-w-sm space-y-6">
        <h1 className="text-3xl font-semibold tracking-tight">Crear Cuenta</h1>
        <LoginForm />
        <p className="text-center text-xs text-[#5c5e62]">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="underline text-[#171a20]">
            Iniciar Sesión
          </Link>
        </p>
      </div>

      <div className="text-center text-xs text-[#5c5e62]">
        Arquitectura Modular Next.js + DatabaseService
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-white py-10 px-6 text-center text-xs text-[#5c5e62] border-t border-gray-100">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <span>Plataforma de Ayuda Directa Trazable © {new Date().getFullYear()}</span>
        <Link href="/postulacion" className="hover:text-[#171a20] font-medium">
          Dossier #LatamDigital
        </Link>
        <Link href="/dashboard" className="hover:text-[#171a20]">
          Panel y SQL Supabase
        </Link>
        <Link href="/api/health" className="hover:text-[#171a20]">
          Estado API
        </Link>
        <span>Next.js 16 + Tailwind v4 + DatabaseService (Supabase)</span>
      </div>
    </footer>
  );
}

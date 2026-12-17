import Link from "next/link";
import { Navbar } from "@/components/layouts/Navbar";
import { Footer } from "@/components/layouts/Footer";
import ButtonGeneric from "@/components/button/ButtonGeneric";
import {
  CURRENT_TRACTION_SUMMARY,
  LATAM_DIGITAL_SUBMISSION_TEXT,
  UNIQUE_VALUE_PROPOSITION,
  WHY_WIN_LATAM_DIGITAL,
} from "@/features/vouchers";

export default function PostulacionPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f4] text-[#171a20]">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-5xl px-6 pt-24 pb-16 space-y-6">
        <div className="rounded-xl bg-white p-6 sm:p-8 shadow-xs space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#3e6ae1]">
            14º Premios #LatamDigital • Cierre 20 de diciembre de 2026
          </p>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight">
            Plataforma de Ayuda Directa Trazable mediante Vales Nominativos y Red de Comercios Aliados
          </h1>
          <p className="text-sm text-[#5c5e62]">
            Dossier estructurado para completar campos de postulación, alianzas B2B y validación piloto en Bolivia con escalamiento a Latinoamérica.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/">
              <ButtonGeneric variant="primary">Ver Landing Interactiva</ButtonGeneric>
            </Link>
            <Link href="/dashboard">
              <ButtonGeneric variant="outline">Ver SQL de Supabase</ButtonGeneric>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-white p-5 shadow-xs space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#5c5e62]">
              Propuesta de Valor Única
            </h2>
            <p className="text-sm leading-relaxed">{UNIQUE_VALUE_PROPOSITION}</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-xs space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#5c5e62]">
              Estado Actual / Tracción
            </h2>
            <p className="text-sm leading-relaxed">{CURRENT_TRACTION_SUMMARY}</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-xs space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#5c5e62]">
              Por qué ganar #LatamDigital
            </h2>
            <p className="text-sm leading-relaxed">{WHY_WIN_LATAM_DIGITAL}</p>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-lg font-semibold">Descripción Ejecutiva Lista para Formulario</h2>
          <pre className="whitespace-pre-wrap rounded-lg bg-[#f4f4f4] p-5 text-xs sm:text-sm leading-relaxed text-[#171a20] border border-black/5">
            {LATAM_DIGITAL_SUBMISSION_TEXT}
          </pre>
        </div>
      </main>
      <Footer />
    </div>
  );
}

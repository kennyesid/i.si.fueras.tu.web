"use client";

import ButtonGeneric from "@/components/button/ButtonGeneric";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="text-2xl font-semibold">Ocurrió un error inesperado</h2>
      <p className="text-sm text-[#5c5e62] max-w-md">{error.message}</p>
      <ButtonGeneric onClick={reset}>Reintentar</ButtonGeneric>
    </div>
  );
}

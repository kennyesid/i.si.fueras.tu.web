import Link from "next/link";
import ButtonGeneric from "@/components/button/ButtonGeneric";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-sm text-[#5c5e62]">La página solicitada no existe.</p>
      <Link href="/">
        <ButtonGeneric>Volver al inicio</ButtonGeneric>
      </Link>
    </div>
  );
}

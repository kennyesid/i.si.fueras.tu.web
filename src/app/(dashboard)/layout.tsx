import Link from "next/link";
import { BrandLogo } from "@/components/shared/BrandLogo";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f4f4f4]">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <Link href="/">
          <BrandLogo />
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/" className="text-[#5c5e62] hover:text-[#171a20]">
            Landing
          </Link>
          <Link href="/postulacion" className="text-[#5c5e62] hover:text-[#171a20]">
            Dossier
          </Link>
          <Link href="/dashboard" className="text-[#171a20]">
            Dashboard
          </Link>
        </nav>
      </header>
      <div className="mx-auto max-w-6xl p-6">{children}</div>
    </div>
  );
}

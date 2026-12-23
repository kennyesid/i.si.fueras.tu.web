"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Globe, Menu, UserCircle2, X } from "lucide-react";
import { mainNavItems } from "@/config/navigation";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { useUiStore } from "@/stores/ui.store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { isMobileMenuOpen, setMobileMenuOpen } = useUiStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-white/95 text-[#171a20] backdrop-blur-md shadow-xs"
            : "bg-transparent text-white"
        )}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <Link href="/" className="flex items-center">
            <BrandLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {mainNavItems.map((item) =>
              item.href.startsWith("/") ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "rounded-[4px] px-4 py-1.5 text-sm font-medium transition-colors",
                    scrolled ? "hover:bg-[#fdc500]" : "hover:bg-[#fdc500]"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "rounded-[4px] px-4 py-1.5 text-sm font-medium transition-colors",
                    scrolled ? "hover:bg-[#fdc500]" : "hover:bg-[#fdc500]"
                  )}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <Link
              href="/postulacion"
              title="Dossier Oficial #LatamDigital"
              className={cn(
                "rounded-[4px] p-2 transition-colors",
                scrolled ? "hover:bg-black/5" : "hover:bg-white/15"
              )}
            >
              <FileText className="h-5 w-5" />
            </Link>
            <Link
              href="/dashboard"
              title="Bolivia → Latinoamérica"
              className={cn(
                "rounded-[4px] p-2 transition-colors",
                scrolled ? "hover:bg-black/5" : "hover:bg-white/15"
              )}
            >
              <Globe className="h-5 w-5" />
            </Link>
            <Link
              href="/login"
              title="Acceso Equipo / Aliados"
              className={cn(
                "rounded-[4px] p-2 transition-colors",
                scrolled ? "hover:bg-black/5" : "hover:bg-white/15"
              )}
            >
              <UserCircle2 className="h-5 w-5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={cn(
              "lg:hidden inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-semibold backdrop-blur-md cursor-pointer",
              scrolled ? "bg-black/5 text-[#171a20]" : "bg-black/25 text-white"
            )}
          >
            <Menu className="h-4 w-4" />
            <span>Menú</span>
          </button>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="ml-auto h-full w-72 bg-white p-6 text-[#171a20] shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <BrandLogo />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full p-1.5 hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-2">
                {mainNavItems.map((item) =>
                  item.href.startsWith("/") ? (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-gray-100"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-gray-100"
                    >
                      {item.label}
                    </a>
                  )
                )}
                <hr className="my-2 border-gray-200" />
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-gray-100"
                >
                  Panel de Registros y SQL
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-gray-100"
                >
                  Iniciar Sesión
                </Link>
              </nav>
            </div>
            <p className="text-xs text-[#5c5e62]">14º Premios #LatamDigital • Cierre 20 Dic 2026</p>
          </aside>
        </div>
      )}
    </>
  );
}

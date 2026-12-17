"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import ButtonGeneric from "@/components/button/ButtonGeneric";
import { useUiStore } from "@/stores/ui.store";
import type { VoucherProgram } from "@/types";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  program: VoucherProgram;
  isFirst?: boolean;
  nextSectionId?: string;
}

export function HeroSection({
  program,
  isFirst = false,
  nextSectionId,
}: HeroSectionProps) {
  const { openModal } = useUiStore();
  const isDarkText = program.theme === "dark";

  const primaryLabel = program.primaryCta || "Simular Aporte Trazable";
  const secondaryLabel = program.secondaryCta || "Ver Dossier #LatamDigital";

  return (
    <section
      id={program.slug}
      className="relative h-[100dvh] w-full snap-start overflow-hidden flex flex-col justify-between"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700"
        style={{
          backgroundImage: `url(${program.imageUrl || "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2000&q=85"})`,
        }}
      />

      <div
        className={cn(
          "absolute inset-0",
          isDarkText
            ? "bg-gradient-to-b from-white/70 via-white/25 to-black/45"
            : "bg-gradient-to-b from-black/55 via-black/25 to-black/65"
        )}
      />

      <div
        className={cn(
          "relative z-10 pt-24 sm:pt-28 text-center px-4 max-w-4xl mx-auto",
          isDarkText ? "text-[#171a20]" : "text-white"
        )}
      >
        {program.badgeLabel && (
          <p className="text-xs uppercase tracking-[0.2em] font-semibold opacity-80 mb-2">
            {program.badgeLabel}
          </p>
        )}
        <h2 className="text-3xl sm:text-5xl md:text-[50px] font-semibold tracking-tight leading-tight">
          {program.title}
        </h2>
        {program.subtitle && (
          <p className="mt-2.5 text-sm sm:text-lg font-medium opacity-95 leading-relaxed">
            {program.subtitle}
          </p>
        )}
      </div>

      <div className="relative z-10 pb-10 sm:pb-12 px-6 flex flex-col items-center">
        <div className="flex w-full max-w-lg flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <ButtonGeneric
            type="button"
            variant="primary"
            className="w-full h-11 px-6 font-semibold"
            onClick={() =>
              openModal(
                program.slug === "sostenibilidad-b2b" ? "alliance" : "donate",
                program.slug
              )
            }
          >
            {primaryLabel}
          </ButtonGeneric>

          <ButtonGeneric
            type="button"
            variant="secondary"
            className="w-full h-11 px-6 font-semibold"
            onClick={() => openModal("dossier", program.slug)}
          >
            {secondaryLabel}
          </ButtonGeneric>
        </div>

        {isFirst && nextSectionId && (
          <a
            href={`#${nextSectionId}`}
            aria-label="Desplazar hacia abajo"
            className="mt-6 text-white/90 hover:text-white animate-bounce"
          >
            <ChevronDown className="h-6 w-6" />
          </a>
        )}
      </div>
    </section>
  );
}

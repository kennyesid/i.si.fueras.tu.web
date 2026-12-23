"use client";

import React, { useRef, useState } from "react";
import { useVoucherPrograms } from "../hooks/useVoucherPrograms";
import { HeroSection } from "./HeroSection";
import { NarrativeSection } from "./NarrativeSection";
import { ResponsiveModal } from "@/components/modal/ResponsiveModal";
import { VoucherModalForm } from "@/components/forms/VoucherModalForm";
import { useUiStore } from "@/stores/ui.store";
import { MultipleLineCarousel } from "./MultipleLineCarousel";

export function LatamLandingExperience() {
  const { programs } = useVoucherPrograms();
  const { modalMode, activeProgramSlug, closeModal } = useUiStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  const selectedProgram =
    programs.find((p) => p.slug === activeProgramSlug) ?? programs[0];

  const modalTitles: Record<"donate" | "alliance" | "dossier", string> = {
    donate: `Registro de Aporte / Piloto — ${selectedProgram?.title ?? ""}`,
    alliance: `Afiliación de Comercio Aliado — ${selectedProgram?.title ?? ""}`,
    dossier: `Dossier #LatamDigital — ${selectedProgram?.title ?? ""}`,
  };

  const handleModalConfirm = () => {
    if (modalMode === "dossier") {
      closeModal();
      return;
    }
    formRef.current?.requestSubmit();
  };

  return (
    <div className="w-full">
      {programs.map((program, index) => {
        if (program.typeVisual === "multiple" && program.typeCarousel === "line") {
          return (
            <MultipleLineCarousel
              key={program.id}
              program={program}
              isFirst={index === 0}
              nextSectionId={programs[index + 1]?.slug}
            />
          );
        }

        if (program.blocks && program.blocks.length > 0) {
          return (
            <NarrativeSection
              key={program.id}
              program={program}
              isFirst={index === 0}
              nextSectionId={programs[index + 1]?.slug}
            />
          );
        }

        return (
          <HeroSection
            key={program.id}
            program={program}
            isFirst={index === 0}
            nextSectionId={programs[index + 1]?.slug}
          />
        );
      })}

      <ResponsiveModal
        isOpen={Boolean(modalMode)}
        onClose={closeModal}
        onConfirm={handleModalConfirm}
        title={modalMode ? modalTitles[modalMode] : ""}
        subtitle={selectedProgram ? selectedProgram.badgeLabel : undefined}
        size={modalMode === "dossier" ? "lg" : "md"}
        confirmText={modalMode === "dossier" ? "Cerrar" : "Guardar Registro"}
        cancelText="Cancelar"
        isProcessing={isProcessing}
        enableButtonConfirm={true}
      >
        {selectedProgram && modalMode && (
          <VoucherModalForm
            program={selectedProgram}
            mode={modalMode}
            formRef={formRef}
            onSubmittingChange={setIsProcessing}
            onSuccessClose={closeModal}
          />
        )}
      </ResponsiveModal>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { CheckCircle2, Copy, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import ButtonGeneric from "@/components/button/ButtonGeneric";
import { OrdersService } from "@/services/orders.service";
import { configService } from "@/services/configService";
import type { VoucherProgram } from "@/types";
import { LATAM_DIGITAL_SUBMISSION_TEXT } from "@/features/vouchers/data/latamDigitalDossier";

interface VoucherModalFormProps {
  program: VoucherProgram;
  mode: "donate" | "alliance" | "dossier";
  formRef: React.RefObject<HTMLFormElement | null>;
  onSubmittingChange: (submitting: boolean) => void;
  onSuccessClose: () => void;
}

export function VoucherModalForm({
  program,
  mode,
  formRef,
  onSubmittingChange,
  onSuccessClose,
}: VoucherModalFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneOrId, setPhoneOrId] = useState("");
  const [city, setCity] = useState("La Paz / El Alto — Bolivia");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (mode === "dossier") {
    const specs = program.specs || {};

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(LATAM_DIGITAL_SUBMISSION_TEXT);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    };

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries(specs).map(([key, value]) => (
            <div
              key={key}
              className="rounded-lg bg-[#f4f4f4] p-3.5 border border-black/5"
            >
              <p className="text-[11px] uppercase tracking-wider text-[#5c5e62]">
                {key}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#171a20]">{value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5c5e62]">
              Texto Base Postulación 14º Premios #LatamDigital (Cierre 20 Dic 2026)
            </p>
            <ButtonGeneric
              type="button"
              variant="ghost"
              className="h-8 px-3 text-xs"
              onClick={handleCopy}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copiado" : "Copiar"}</span>
            </ButtonGeneric>
          </div>
          <pre className="whitespace-pre-wrap text-xs text-[#171a20] bg-[#f4f4f4] p-3 rounded-md max-h-60 overflow-y-auto leading-relaxed">
            {LATAM_DIGITAL_SUBMISSION_TEXT}
          </pre>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    onSubmittingChange(true);

    const { error } = await OrdersService.createClaim({
      programId: program.id,
      programSlug: program.slug,
      fullName,
      email,
      phoneOrId,
      city,
      mode,
      status: "pending",
      state: true,
      groupId: configService.getGroupId(),
    });

    onSubmittingChange(false);

    if (error) {
      setErrorMsg(error);
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-5 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
        <h4 className="text-lg font-semibold text-[#171a20]">
          Registro guardado para {program.title}
        </h4>
        <p className="text-xs text-[#5c5e62]">
          Persistido mediante <code>OrdersService.createClaim</code> y{" "}
          <code>DatabaseService</code>.
        </p>
        <ButtonGeneric variant="primary" onClick={onSuccessClose}>
          Listo
        </ButtonGeneric>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nombre completo o Razón Social"
        placeholder="Ej. Farmacia / Empresa / Donante"
        required
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />
      <Input
        label="Correo electrónico"
        type="email"
        placeholder="contacto@organizacion.org"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="Teléfono / Cédula o NIT"
          placeholder="+591 70000000 / CI"
          required
          value={phoneOrId}
          onChange={(e) => setPhoneOrId(e.target.value)}
        />
        <Input
          label="Ciudad / País"
          placeholder="La Paz, Bolivia"
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      {errorMsg && (
        <p className="rounded bg-red-50 p-2.5 text-xs text-red-600">
          {errorMsg}
        </p>
      )}
    </form>
  );
}

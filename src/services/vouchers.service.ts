import { DatabaseService } from "@/lib/dataBase/databaseService";
import type { VoucherProgram } from "@/types";
import { configService } from "./configService";

const groupId = configService.getGroupId();
const programDbService = new DatabaseService<VoucherProgram>("voucher_programs", groupId, true);

export const LATAM_PILLAR_SHOWCASE_DATA: VoucherProgram[] = [
  {
    id: 1,
    slug: "vales-nominativos-trazables",
    title: "Ayuda Directa Trazable",
    subtitle:
      "Vales digitales nominativos canjeables con Cédula de Identidad en comercios aliados, sin efectivo ni intermediarios.",
    badgeLabel: "14º Premios #LatamDigital • Cierre 20 Dic 2026",
    categoryId: 1,
    category: "commerce",
    typeVisual: "multiple",
    typeCarousel: "line",
    imageUrl:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2000&q=85",
    imageUrlArray:[
  {
    id: 1,
    name: "Ayuda Directa Trazable",
    description:
      "Vales digitales nominativos canjeables con Cédula de Identidad en comercios aliados, sin efectivo ni intermediarios.",
    imageUrl:
      "./images/portal/help_02.jpg",
    imageHover:
      "./images/portal/help_convert_02.jpeg",
  },
  {
    id: 2,
    name: "Ayuda Directa Trazable",
    description:
      "Vales digitales nominativos canjeables con Cédula de Identidad en comercios aliados, sin efectivo ni intermediarios.",
    imageUrl:
      "./images/portal/help_03.jpg",
    imageHover:
      "./images/portal/help_convert_03.jpeg",
  },
  {
    id: 3,
    name: "Ayuda Directa Trazable",
    description:
      "Vales digitales nominativos canjeables con Cédula de Identidad en comercios aliados, sin efectivo ni intermediarios.",
    imageUrl:
      "./images/portal/help_08.png",
    imageHover:
      "./images/portal/help_convert_08.jpeg",
  },
  {
    id: 4,
    name: "Ayuda Directa Trazable",
    description:
      "Vales digitales nominativos canjeables con Cédula de Identidad en comercios aliados, sin efectivo ni intermediarios.",
    imageUrl:
      "./images/portal/help_05.jpg",
    imageHover:
      "./images/portal/help_convert_05.jpeg",
  },
  {
    id: 5,
    name: "Ayuda Directa Trazable",
    description:
      "Vales digitales nominativos canjeables con Cédula de Identidad en comercios aliados, sin efectivo ni intermediarios.",
    imageUrl:
      "./images/portal/help_01.jpg",
    imageHover:
      "./images/portal/help_convert_01.jpg",
  },
  {
    id: 6,
    name: "Ayuda Directa Trazable",
    description:
      "Vales digitales nominativos canjeables con Cédula de Identidad en comercios aliados, sin efectivo ni intermediarios.",
    imageUrl:
      "./images/portal/help_02.jpg",
    imageHover:
      "./images/portal/help_convert_02.jpg",
  },
  {
    id: 7,
    name: "Ayuda Directa Trazable",
    description:
      "Vales digitales nominativos canjeables con Cédula de Identidad en comercios aliados, sin efectivo ni intermediarios.",
    imageUrl:
      "./images/portal/help_03.jpg",
    imageHover:
      "./images/portal/help_convert_03.jpg",
  },
{
    id: 8,
    name: "Ayuda Directa Trazable",
    description:
      "Vales digitales nominativos canjeables con Cédula de Identidad en comercios aliados, sin efectivo ni intermediarios.",
    imageUrl:
      "./images/portal/help_04.jpg",
    imageHover:
      "./images/portal/help_convert_04.jpg",
  }
    ],
    mobileImageUrl: null,
    theme: "light",
    primaryCta: "Simular Aporte Trazable",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      VerificacionIdentidad: "7 días + 2 referencias verificables",
      CanjePresencial: "Cédula de Identidad + código de seguridad",
      ComisionBeneficiario: "0% descuento sobre la ayuda",
      Escalamiento: "Piloto Bolivia → Toda Latinoamérica",
    },
    sortOrder: 1,
    state: true,
    groupId: 1,
    pillarDetails: [
      {
        id: 101,
        programId: 1,
        name: "100% Destino Verificable",
        description:
          "El donante elige el rubro (salud, alimentación básica o educación) y valida el canje en comercio aliado.",
        state: true,
        groupId: 1,
      },
    ],
    metricDetails: [
      { id: 201, programId: 1, label: "Ciclo de Verificación", value: "7 días", state: true, groupId: 1 },
    ],
  },
  {
    id: 2,
    slug: "el-problema",
    title: "El Problema que Resolvemos",
    subtitle:
      "Trabajadores informales, familias vulnerables y pacientes hospitalarios expuestos ante emergencias frente a la desconfianza y fricción bancaria.",
    badgeLabel: "Diagnóstico Regional LATAM",
    categoryId: 2,
    category: "health",
    imageUrl:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=2000&q=85",
    mobileImageUrl: null,
    theme: "dark",
    primaryCta: "Registrar Aliado / Donante",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      PoblacionObjetivo: "Trabajadores informales, familias y pacientes voluntarios",
      BarreraPrincipal: "Desconfianza por falta de trazabilidad en efectivo",
      FriccionOperativa: "Altos costos y bloqueos bancarios para ayuda directa",
    },
    sortOrder: 2,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
  },
  {
    id: 3,
    slug: "cuatro-pilares",
    title: "Modelo de 4 Pilares",
    subtitle:
      "Diagnóstico de brecha económica real, protocolo anti-fraude de 7 días, red B2B con Cédula de Identidad y sostenibilidad ética.",
    badgeLabel: "Arquitectura Operativa y Anti-Fraude",
    categoryId: 3,
    category: "food",
    imageUrl:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=2000&q=85",
    mobileImageUrl: null,
    theme: "dark",
    primaryCta: "Simular Aporte Trazable",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Pilar1: "Ficha transparente de ingresos vs. gastos esenciales",
      Pilar2: "Verificación de 7 días + mínimo 2 referencias cercanas",
      Pilar3: "Canje presencial en farmacias, hipermercados, colegios y restaurantes",
      Pilar4: "Acuerdos B2B + publicidad no invasiva sin descontar al beneficiario",
    },
    sortOrder: 3,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
  },
  {
    id: 4,
    slug: "sostenibilidad-b2b",
    title: "Red B2B y Sostenibilidad Ética",
    subtitle:
      "Comercios aliados ganan ventas garantizadas y tráfico sin pauta previa; el beneficiario recibe el 100% íntegro sin recargos sorpresa.",
    badgeLabel: "Modelo B2B + Impacto Social",
    categoryId: 4,
    category: "commerce",
    imageUrl:
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=2000&q=85",
    mobileImageUrl: null,
    theme: "light",
    primaryCta: "Afiliar Comercio Aliado",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      Beneficiario: "100% del vale íntegro sin descuentos",
      Donante: "Sin recargos sorpresa + trazabilidad de rubro",
      ComercioAliado: "Farmacias, hipermercados, almacenes, restaurantes, colegios y refugios",
    },
    sortOrder: 4,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
  },
  {
    id: 5,
    slug: "impacto-y-escalabilidad",
    title: "Validación en Bolivia y Escala LATAM",
    subtitle:
      "Nacemos en Bolivia validando con comercios de proximidad, con arquitectura lista para escalar auditoría de ayuda en toda Latinoamérica.",
    badgeLabel: "Emprendimiento Digital • #LatamDigital",
    categoryId: 5,
    category: "education",
    imageUrl:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=2000&q=85",
    mobileImageUrl: null,
    theme: "dark",
    primaryCta: "Postular / Solicitar Dossier",
    secondaryCta: "Ver Dossier #LatamDigital",
    specs: {
      EtapaActual: "MVP en arquitectura, validación operativa y alianzas piloto en Bolivia",
      HorizonteRegional: "Escalabilidad a mercados de toda Latinoamérica",
      StackTecnologico: "Next.js + Tailwind CSS + Supabase + DatabaseService",
    },
    sortOrder: 5,
    state: true,
    groupId: 1,
    pillarDetails: [],
    metricDetails: [],
  },
];

function normalizeProgram(raw: Record<string, unknown>): VoucherProgram {
  const fallback =
    LATAM_PILLAR_SHOWCASE_DATA.find(
      (item) => item.slug === raw?.slug || item.id === Number(raw?.id)
    ) ?? LATAM_PILLAR_SHOWCASE_DATA[0];

  const primaryCta =
    typeof raw?.primaryCta === "string"
      ? raw.primaryCta
      : typeof raw?.primary_cta === "string"
        ? raw.primary_cta
        : fallback.primaryCta;

  const secondaryCta =
    typeof raw?.secondaryCta === "string"
      ? raw.secondaryCta
      : typeof raw?.secondary_cta === "string"
        ? raw.secondary_cta
        : fallback.secondaryCta;

  return {
    ...fallback,
    ...(raw as Partial<VoucherProgram>),
    id: Number(raw?.id ?? fallback.id),
    slug: typeof raw?.slug === "string" ? raw.slug : fallback.slug,
    title: typeof raw?.title === "string" ? raw.title : fallback.title,
    subtitle: typeof raw?.subtitle === "string" ? raw.subtitle : fallback.subtitle,
    badgeLabel:
      typeof raw?.badgeLabel === "string"
        ? raw.badgeLabel
        : typeof raw?.badge_label === "string"
          ? raw.badge_label
          : fallback.badgeLabel,
    categoryId: Number(raw?.categoryId ?? raw?.category_id ?? fallback.categoryId),
    category:
      raw?.category === "health" ||
      raw?.category === "food" ||
      raw?.category === "education" ||
      raw?.category === "commerce"
        ? raw.category
        : fallback.category,
    imageUrl:
      typeof raw?.imageUrl === "string"
        ? raw.imageUrl
        : typeof raw?.image_url === "string"
          ? raw.image_url
          : fallback.imageUrl,
    mobileImageUrl:
      typeof raw?.mobileImageUrl === "string" ? raw.mobileImageUrl : null,
    theme: raw?.theme === "dark" || raw?.theme === "light" ? raw.theme : fallback.theme,
    primaryCta,
    secondaryCta,
    specs:
      raw?.specs && typeof raw.specs === "object"
        ? (raw.specs as Record<string, string>)
        : fallback.specs,
    sortOrder: Number(raw?.sortOrder ?? raw?.sort_order ?? fallback.sortOrder),
    state: typeof raw?.state === "boolean" ? raw.state : true,
    groupId: Number(raw?.groupId ?? raw?.group_id ?? fallback.groupId ?? 1),
  };
}

export async function getVoucherPrograms(): Promise<VoucherProgram[]> {
  try {
    const records = await programDbService.getAll("sortOrder", true);
    if (!records || records.length === 0) {
      return LATAM_PILLAR_SHOWCASE_DATA;
    }
    return records.map((item) => normalizeProgram(item as unknown as Record<string, unknown>));
  } catch {
    return LATAM_PILLAR_SHOWCASE_DATA;
  }
}

export const VouchersService = {
  getVoucherPrograms,
};

import { DatabaseService } from "@/lib/dataBase/databaseService";
import type { VoucherProgram } from "@/types";
import { configService } from "./configService";

const groupId = configService.getGroupId();
const programDbService = new DatabaseService<VoucherProgram>("voucher_programs", groupId, true);

export const LATAM_PILLAR_SHOWCASE_DATA: VoucherProgram[] = [
  {
    id: 1,
    slug: "vales-nominativos-trazables",
    title: "¿Y si fueras tú?",
    subtitle:
      "Nadie sabe qué tan grande es el problema de otro hasta que lo vive. Detrás de cada mirada hay un padre y una madre que no puden dar de comer a sus hijos, un niño que calló su enfermedad por no tener dinero. Hoy puedes ser la razón por la que alguien respire tranquilo: ayudar a uno es cambiar la vida de muchos.",
    badgeLabel: "14º Premios #LatamDigital",
    categoryId: 1,
    category: "commerce",
    typeVisual: "multiple",
    typeCarousel: "line",
    imageUrl:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2000&q=85",
    imageUrlArray: [
      {
        id: 1,
        name: "Un futuro que empieza hoy",
        description:
          "Cuando extiendes la mano, no solo cambias el día de un niño: cambias su historia, la de su familia y la de su mañana. Ayudar a uno es transformar a muchos.",
        imageUrl: "./images/portal/help_02.jpg",
        imageHover: "./images/portal/help_convert_02.jpeg",
      },
      {
        id: 2,
        name: "El abuelo que aún sonríe",
        description:
          "Años de trabajo no deberían terminar en la indiferencia. Un vale de comida o medicina le devuelve la tranquilidad de saber que alguien lo vio.",
        imageUrl: "./images/portal/help_03.jpg",
        imageHover: "./images/portal/help_convert_03.jpeg",
      },
      {
        id: 3,
        name: "La dignidad de una madre",
        description:
          "Ella no pide caridad: pide una oportunidad para su hijo. Tu ayuda no solo le da alimento, le devuelve la esperanza de un futuro distinto para los dos.",
        imageUrl: "./images/portal/help_08.png",
        imageHover: "./images/portal/help_convert_08.jpeg",
      },
      {
        id: 4,
        name: "Una infancia que merece más",
        description:
          "Detrás de esa mirada hay sueños que no deberían esperar. Con tu apoyo, una niña deja de vender en la calle y empieza a vivir su infancia.",
        imageUrl: "./images/portal/help_09.jpg",
        imageHover: "./images/portal/help_convert_09.jpeg",
      },
      {
        id: 5,
        name: "Dos vidas, un mismo apoyo",
        description:
          "Ayudar a esta madre es ayudar también a su pequeño. Un solo gesto tuyo puede cambiar el presente y el futuro de una familia entera.",
        imageUrl: "./images/portal/help_11.jpg",
        imageHover: "./images/portal/help_convert_11.jpeg",
      },
      {
        id: 6,
        name: "La salud no debería tener precio",
        description:
          "Para un niño enfermo, cada día cuenta. Tu ayuda se convierte en medicinas, en descanso, en la posibilidad de volver a jugar.",
        imageUrl: "./images/portal/help_06.jpg",
        imageHover: "./images/portal/help_convert_06.jpeg",
      },
      {
        id: 7,
        name: "Un niño con una canasta llena de esperanza",
        description:
          "Él carga más de lo que su edad merece. Con tu apoyo, esa canasta deja de ser trabajo y se convierte en el camino hacia sus sueños.",
        imageUrl: "./images/portal/help_01.jpg",
        imageHover: "./images/portal/help_convert_01.jpeg",
      },
      {
        id: 8,
        name: "Una infancia que no debería trabajar",
        description:
          "Mientras otros niños juegan, él lustra zapatos para llevar algo a casa. Tu ayuda no le quita su esfuerzo: le devuelve lo que nunca debió perder, su infancia. Ayudar a uno es cambiar la vida de muchos.",
        imageUrl: "./images/portal/help_12.jpg",
        imageHover: "./images/portal/help_convert_12.jpeg",
      },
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

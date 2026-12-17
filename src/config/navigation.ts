export interface NavItem {
  label: string;
  href: string;
  category: "problem" | "pillars" | "model" | "dossier" | "impact";
}

export const mainNavItems: NavItem[] = [
  { label: "El Problema", href: "#el-problema", category: "problem" },
  { label: "4 Pilares", href: "#cuatro-pilares", category: "pillars" },
  { label: "Sostenibilidad", href: "#sostenibilidad-b2b", category: "model" },
  { label: "Dossier #LatamDigital", href: "/postulacion", category: "dossier" },
  { label: "Escalamiento", href: "#impacto-y-escalabilidad", category: "impact" },
];

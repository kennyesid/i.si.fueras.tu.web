export interface NavItem {
  label: string;
  href: string;
  category:
    | "casos"
    | "ayudar"
    | "modelo"
    | "aliados"
    | "impacto"
    | "contacto"
    | "dossier";
}

export const mainNavItems: NavItem[] = [
  { label: "Casos", href: "#personas-que-necesitan-ayuda", category: "casos" },
  { label: "Quiero ayudar", href: "#quiero-ayudar", category: "ayudar" },
  { label: "Cómo funciona", href: "#como-funciona", category: "modelo" },
  { label: "Empresas aliadas", href: "#empresas-aliadas", category: "aliados" },
  { label: "Transparencia", href: "#transparencia-e-impacto", category: "impacto" },
  { label: "Contacto", href: "#contacto-y-faq", category: "contacto" },
  { label: "Dossier #LatamDigital", href: "/postulacion", category: "dossier" },
];

export interface VoucherPillarDetail {
  id: number;
  programId: number;
  name: string;
  description?: string | null;
  createdBy?: string | null;
  state?: boolean;
  groupId?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface VoucherMetricDetail {
  id: number;
  programId: number;
  label: string;
  value: string;
  state?: boolean;
  groupId?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface imageArray {
  id?: number;
  name?: string;
  description?: string;
  imageUrl?: string;
  imageHover?: string;
  imageHOver?: string;
}

export type SectionBlockType =
  | "narrative"
  | "cards"
  | "catalog"
  | "steps"
  | "roadmap"
  | "stats"
  | "faq"
  | "contact";

export interface SectionBlockItem {
  id?: number | string;
  name?: string;
  description?: string;
  imageUrl?: string;
  icon?: string;
  value?: string;
  label?: string;
  action?: "donate" | "alliance" | "dossier" | string;
}

export interface SectionBlock {
  type: SectionBlockType;
  eyebrow?: string;
  title?: string;
  description?: string;
  quote?: string;
  note?: string;
  tags?: string[];
  items?: SectionBlockItem[];
}

export interface VoucherProgram {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  categoryId: number;
  category: "health" | "food" | "education" | "commerce";
  typeVisual?: string | null; 
  typeCarousel?: string | null;
  imageUrl: string;
  imageUrlArray?: imageArray[] | null;
  mobileImageUrl?: string | null;
  theme: "light" | "dark";
  primaryCta: string;
  secondaryCta: string;
  specs?: Record<string, string> | null;
  blocks?: SectionBlock[] | null;
  sortOrder: number;
  state: boolean;
  groupId?: number;
  createdAt?: string;
  updatedAt?: string;
  pillarDetails?: VoucherPillarDetail[];
  metricDetails?: VoucherMetricDetail[];
}

export interface VoucherClaimRecord {
  id: number;
  programId?: number;
  programSlug: string;
  fullName: string;
  email: string;
  phoneOrId: string;
  city: string;
  mode: "donate" | "alliance" | "dossier";
  status: "pending" | "verified" | "active";
  state: boolean;
  groupId?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserProfile {
  id: number | string;
  email: string;
  fullName?: string | null;
  role: "user" | "admin";
  state?: boolean;
  groupId?: number;
  createdAt?: string;
}

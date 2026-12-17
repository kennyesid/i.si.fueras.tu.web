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

export interface VoucherProgram {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  categoryId: number;
  category: "health" | "food" | "education" | "commerce";
  imageUrl: string;
  mobileImageUrl?: string | null;
  theme: "light" | "dark";
  primaryCta: string;
  secondaryCta: string;
  specs?: Record<string, string> | null;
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

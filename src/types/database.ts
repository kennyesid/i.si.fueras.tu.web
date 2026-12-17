export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type {
  VoucherProgram,
  VoucherPillarDetail,
  VoucherMetricDetail,
  VoucherClaimRecord,
  UserProfile,
} from "./product";

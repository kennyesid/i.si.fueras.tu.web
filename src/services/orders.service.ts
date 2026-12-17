import { DatabaseService } from "@/lib/dataBase/databaseService";
import { configService } from "./configService";
import type { ActionResponse, VoucherClaimRecord } from "@/types";

const groupId = configService.getGroupId();
const claimsDbService = new DatabaseService<VoucherClaimRecord>("voucher_claims", groupId, true);

export type CreateClaimInput = Omit<VoucherClaimRecord, "id" | "createdAt" | "updatedAt">;

export class OrdersService {
  static async createClaim(input: CreateClaimInput): Promise<ActionResponse<VoucherClaimRecord>> {
    try {
      const created = await claimsDbService.create(input);
      return { data: created, error: null };
    } catch (err) {
      const message = err instanceof Error ? err.message : "No se pudo registrar el registro";
      return { data: null, error: message };
    }
  }

  static async listRecentClaims(): Promise<VoucherClaimRecord[]> {
    try {
      return await claimsDbService.getAll("id", false);
    } catch {
      return [];
    }
  }
}

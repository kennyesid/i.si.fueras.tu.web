export interface VoucherAllocationPayload {
  amountUsd: number;
  category: "health" | "food" | "education";
  recipientIdNumber: string;
}

export class PaymentService {
  static async prepareVoucherAllocation(payload: VoucherAllocationPayload) {
    return {
      allocationId: `vch_${Date.now()}`,
      status: "ready",
      ...payload,
    };
  }
}

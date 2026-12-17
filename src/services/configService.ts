export class ConfigService {
  getGroupId(): number {
    if (typeof window !== "undefined") {
      const storedGroupId = sessionStorage.getItem("groupId");
      if (storedGroupId && !Number.isNaN(Number(storedGroupId))) {
        return Number(storedGroupId);
      }
    }
    return 1;
  }

  setGroupId(groupId: number): void {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("groupId", String(groupId));
    }
  }
}

export const configService = new ConfigService();

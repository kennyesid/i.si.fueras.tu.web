import { DatabaseService } from "@/lib/dataBase/databaseService";
import { configService } from "./configService";
import type { UserProfile } from "@/types";

const groupId = configService.getGroupId();
const profileDbService = new DatabaseService<UserProfile>("profiles", groupId, true);

export class UsersService {
  static async getProfileByEmail(email: string): Promise<UserProfile | null> {
    return null;
    // try {
    //   return await profileDbService.getByField("email", email);
    // } catch {
    //   return null;
    // }
  }
}

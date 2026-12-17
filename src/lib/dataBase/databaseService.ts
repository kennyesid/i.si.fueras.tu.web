import { getSupabaseClient } from "@/lib/dataBase/supabaseClient";

export class DatabaseService<T extends { id?: number | string }> {
  private tableName: string;
  private groupId: number;
  private hasGroupId: boolean;

  constructor(tableName: string, groupId: number = 1, hasGroupId: boolean = false) {
    this.tableName = tableName;
    this.groupId = groupId;
    this.hasGroupId = hasGroupId;
  }

  async getAll(orderBy: keyof T & string = "id" as keyof T & string, ascending = true): Promise<T[]> {
    const supabase = getSupabaseClient();
    if (!supabase) return [];

    let query = supabase.from(this.tableName).select("*").eq("state", true);
    if (this.hasGroupId) query = query.eq("groupId", this.groupId);

    const { data, error } = await query.order(orderBy, { ascending });
    if (error) throw error;
    return (data ?? []) as T[];
  }

  async create(item: Omit<T, "id" | "createdAt" | "updatedAt">): Promise<T> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { ...(item as T), id: Date.now(), createdAt: new Date().toISOString() };
    }

    const itemToInsert = this.hasGroupId ? { ...item, groupId: this.groupId } : item;
    const { data, error } = await supabase
      .from(this.tableName)
      .insert([itemToInsert] as never)
      .select()
      .single();

    if (error) throw error;
    return data as T;
  }
}

export type ActionResponse<T> = {
  data: T | null;
  error: string | null;
};

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

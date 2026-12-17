export interface ApiRequestConfig {
  headers?: Record<string, string>;
  cache?: RequestCache;
  next?: { revalidate?: number; tags?: string[] };
}

export interface ApiError {
  status: number;
  message: string;
  code?: string;
}

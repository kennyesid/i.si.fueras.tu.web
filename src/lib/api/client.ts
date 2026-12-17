import type { ApiRequestConfig } from "@/types";
import { handleApiResponse } from "./interceptors";

export const apiClient = {
  async get<T>(url: string, config?: ApiRequestConfig): Promise<T> {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...config?.headers,
      },
      cache: config?.cache,
      next: config?.next,
    });
    return handleApiResponse<T>(response);
  },

  async post<T, B = unknown>(url: string, body: B, config?: ApiRequestConfig): Promise<T> {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...config?.headers,
      },
      body: JSON.stringify(body),
    });
    return handleApiResponse<T>(response);
  },
};

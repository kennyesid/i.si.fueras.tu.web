import type { ApiError } from "@/types";

export async function handleApiResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error: ApiError = {
      status: response.status,
      message: `Error en petición HTTP (${response.status}): ${response.statusText}`,
    };
    throw error;
  }
  return (await response.json()) as T;
}

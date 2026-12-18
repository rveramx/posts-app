import { create, isAxiosError, isCancel, type AxiosRequestConfig } from "axios";

const http = create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10_000,
});

export class ApiError extends Error {
  name = "ApiError";

  constructor(public status: number | null) {
    super(status ? `HTTP ${status}` : "No response");
  }

  get isOffline() {
    return this.status === null;
  }
}

export async function get<T>(url: string, config?: AxiosRequestConfig) {
  try {
    console.log(url);
    const res = await http.get<T>(url, config);
    return res.data;
  } catch (error) {
    // Deliberate aborts must be handled, TanStack Query treats them as cancellation, not as failures.
    if (isCancel(error) || !isAxiosError(error)) throw error;
    throw new ApiError(error.response?.status ?? null);
  }
}

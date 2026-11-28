export class ApiError extends Error {
  statusCode: number;
  error: string;

  constructor(statusCode: number, message: string, error = "Error") {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.error = error;
  }
}

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api").replace(/\/$/, "");

export function getApiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${API_URL}${normalized}`;
}

export function shouldUseMocks(): boolean {
  return process.env.NEXT_PUBLIC_USE_MOCKS !== "false";
}

interface ApiFetchOptions extends RequestInit {
  token?: string | null;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
}

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const { token, headers, ...rest } = options;
  const response = await fetch(getApiUrl(path), {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers ?? {}),
    },
  });

  if (response.status === 204) return undefined as T;

  const contentType = response.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await response.json().catch(() => null) : await response.text().catch(() => null);

  if (!response.ok) {
    const body = (payload ?? {}) as { message?: string | string[]; error?: string; statusCode?: number };
    const message = Array.isArray(body.message) ? body.message.join(", ") : body.message;
    throw new ApiError(body.statusCode ?? response.status, message || response.statusText, body.error ?? "Error");
  }

  return payload as T;
}


import { redirect } from "next/navigation";
import { apiFetch, ApiError, type ApiFetchOptions } from "@/lib/api/client";
import { getSessionToken } from "./session";

export async function adminApiFetch<T>(path: string, options: Omit<ApiFetchOptions, "token"> = {}): Promise<T> {
  const token = await getSessionToken();
  if (!token) redirect("/admin/login");

  try {
    return await apiFetch<T>(path, { ...options, token, cache: "no-store" });
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 401) {
      redirect("/admin/login");
    }
    throw error;
  }
}

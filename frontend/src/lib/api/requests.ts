import type { AdoptionRequest, RequestSummary, RequestTracking } from "@/types/request";
import { adminApiFetch } from "@/server/admin-api";
import { apiFetch, ApiError } from "./client";

function isNotFoundOrInvalid(error: unknown): boolean {
  return error instanceof ApiError && (error.statusCode === 404 || error.statusCode === 400);
}

export async function getRequests(): Promise<RequestSummary[]> {
  return adminApiFetch<RequestSummary[]>("/admin/adoption-requests");
}

export async function getRequest(id: string): Promise<AdoptionRequest | undefined> {
  try {
    return await adminApiFetch<AdoptionRequest>(`/admin/adoption-requests/${encodeURIComponent(id)}`);
  } catch (error) {
    if (isNotFoundOrInvalid(error)) return undefined;
    throw error;
  }
}

export async function trackRequest(code: string): Promise<RequestTracking | null> {
  try {
    return await apiFetch<RequestTracking>(`/adoption-requests/track/${encodeURIComponent(code)}`, {
      cache: "no-store",
    });
  } catch (error) {
    if (isNotFoundOrInvalid(error)) return null;
    throw error;
  }
}

import type { AdoptionRequest, RequestSummary, RequestTracking } from "@/types/request";
import { mockRequests, MOCK_NOW } from "./mock-requests";
import { apiFetch, shouldUseMocks } from "./client";
import { getSessionToken } from "@/server/session";
import { businessDaysBetween } from "@/lib/metrics";

export async function getRequests(): Promise<RequestSummary[]> {
  if (shouldUseMocks()) {
    const now = MOCK_NOW;
    return [...mockRequests]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map((r) => ({
        id: r.id,
        trackingCode: r.trackingCode,
        applicantName: r.applicantName,
        animalId: r.animalId,
        animalName: r.animalName ?? "—",
        status: r.status,
        createdAt: r.createdAt,
        firstResponseAt: r.firstResponseAt,
        overdue: !r.firstResponseAt && businessDaysBetween(new Date(r.createdAt), now) > 3,
        waitingBusinessDays: !r.firstResponseAt ? businessDaysBetween(new Date(r.createdAt), now) : 0,
      }));
  }
  const token = await getSessionToken();
  return apiFetch<RequestSummary[]>("/admin/adoption-requests", { token, cache: "no-store" });
}

export async function getRequest(id: string): Promise<AdoptionRequest | undefined> {
  if (shouldUseMocks()) return mockRequests.find((r) => r.id === id);
  const token = await getSessionToken();
  try {
    return await apiFetch<AdoptionRequest>(`/admin/adoption-requests/${id}`, { token, cache: "no-store" });
  } catch {
    return undefined;
  }
}

export async function trackRequest(code: string): Promise<RequestTracking | null> {
  if (shouldUseMocks()) {
    const found = mockRequests.find((r) => r.trackingCode.toUpperCase() === code.toUpperCase());
    if (!found) return null;
    return {
      trackingCode: found.trackingCode,
      status: found.status,
      animalName: found.animalName ?? "—",
      createdAt: found.createdAt,
      updatedAt: found.history[found.history.length - 1]?.at ?? found.createdAt,
    };
  }
  try {
    return await apiFetch<RequestTracking>(`/adoption-requests/track/${encodeURIComponent(code)}`, { cache: "no-store" });
  } catch {
    return null;
  }
}

export function getNow(): Date {
  return shouldUseMocks() ? MOCK_NOW : new Date();
}


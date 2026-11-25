import type { AdoptionRequest } from "@/types/request";
import { MOCK_NOW, mockRequests } from "./mock-requests";

// TODO(Dev 1 + Dev 2): reemplazar por fetch autenticado a `${NEXT_PUBLIC_API_URL}/adoption-requests`.

export async function getRequests(): Promise<AdoptionRequest[]> {
  return [...mockRequests].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getRequest(id: string): Promise<AdoptionRequest | undefined> {
  return mockRequests.find((r) => r.id === id);
}

/** Con la API real, esto es simplemente `new Date()` en el servidor. */
export function getNow(): Date {
  return MOCK_NOW;
}

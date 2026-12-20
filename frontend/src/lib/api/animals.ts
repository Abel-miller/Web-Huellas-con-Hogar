import type { Animal } from "@/types/animal";
import { adminApiFetch } from "@/server/admin-api";
import { apiFetch, ApiError } from "./client";

export interface AnimalFilters {
  species?: string;
  size?: string;
  age?: string;
  status?: string;
}

function qs(params: AnimalFilters): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const query = search.toString();
  return query ? `?${query}` : "";
}

function isNotFoundOrInvalidId(error: unknown): boolean {
  return error instanceof ApiError && (error.statusCode === 404 || error.statusCode === 400);
}

export async function getAnimals(filters: AnimalFilters = {}): Promise<Animal[]> {
  return apiFetch<Animal[]>(`/animals${qs(filters)}`, { cache: "no-store" });
}

export async function getAnimal(id: string): Promise<Animal | undefined> {
  try {
    return await apiFetch<Animal>(`/animals/${encodeURIComponent(id)}`, { cache: "no-store" });
  } catch (error) {
    if (isNotFoundOrInvalidId(error)) return undefined;
    throw error;
  }
}

export async function getAllAnimals(): Promise<Animal[]> {
  return adminApiFetch<Animal[]>("/admin/animals");
}

export async function getAnyAnimal(id: string): Promise<Animal | undefined> {
  try {
    return await adminApiFetch<Animal>(`/admin/animals/${encodeURIComponent(id)}`);
  } catch (error) {
    if (isNotFoundOrInvalidId(error)) return undefined;
    throw error;
  }
}

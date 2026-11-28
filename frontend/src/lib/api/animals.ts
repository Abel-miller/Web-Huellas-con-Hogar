import type { Animal } from "@/types/animal";
import { mockAnimals } from "./mock-animals";
import { apiFetch, shouldUseMocks } from "./client";
import { getSessionToken } from "@/server/session";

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

const isPublished = (a: Animal) => a.status === "available" || a.status === "in_process";

export async function getAnimals(filters: AnimalFilters = {}): Promise<Animal[]> {
  if (shouldUseMocks()) {
    return mockAnimals.filter(isPublished).filter((a) => {
      if (filters.species && a.species !== filters.species) return false;
      if (filters.size && a.size !== filters.size) return false;
      if (filters.age) {
        const group = a.ageMonths < 12 ? "puppy" : a.ageMonths < 48 ? "young" : "adult";
        if (group !== filters.age) return false;
      }
      return true;
    });
  }
  return apiFetch<Animal[]>(`/animals${qs(filters)}`, { cache: "no-store" });
}

export async function getAnimal(id: string): Promise<Animal | undefined> {
  if (shouldUseMocks()) return mockAnimals.filter(isPublished).find((a) => a.id === id);
  try {
    return await apiFetch<Animal>(`/animals/${id}`, { cache: "no-store" });
  } catch {
    return undefined;
  }
}

export async function getAllAnimals(): Promise<Animal[]> {
  if (shouldUseMocks()) return mockAnimals;
  const token = await getSessionToken();
  return apiFetch<Animal[]>("/admin/animals", { token, cache: "no-store" });
}

export async function getAnyAnimal(id: string): Promise<Animal | undefined> {
  if (shouldUseMocks()) return mockAnimals.find((a) => a.id === id);
  const token = await getSessionToken();
  try {
    return await apiFetch<Animal>(`/admin/animals/${id}`, { token, cache: "no-store" });
  } catch {
    return undefined;
  }
}


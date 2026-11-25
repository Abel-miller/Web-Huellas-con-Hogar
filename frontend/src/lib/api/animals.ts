import type { Animal } from "@/types/animal";
import { mockAnimals } from "./mock-animals";

// TODO(Dev 1 + Dev 2): reemplazar por fetch a `${NEXT_PUBLIC_API_URL}/animals`
// cuando el backend publique el endpoint. Las páginas ya consumen estas funciones,
// así que el cambio queda aislado aquí.

const isPublished = (a: Animal) => a.status === "available" || a.status === "in_process";

/** Sitio público: solo animales publicados (disponibles o en proceso). */
export async function getAnimals(): Promise<Animal[]> {
  return mockAnimals.filter(isPublished);
}

export async function getAnimal(id: string): Promise<Animal | undefined> {
  return mockAnimals.filter(isPublished).find((a) => a.id === id);
}

/** Panel administrativo: todos los animales, incluidos borradores y adoptados. */
export async function getAllAnimals(): Promise<Animal[]> {
  return mockAnimals;
}

export async function getAnyAnimal(id: string): Promise<Animal | undefined> {
  return mockAnimals.find((a) => a.id === id);
}

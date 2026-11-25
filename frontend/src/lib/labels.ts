import type { AnimalStatus, Sex, Size, Species } from "@/types/animal";
import type { RequestStatus } from "@/types/request";

export const speciesLabel: Record<Species, string> = { dog: "Perro", cat: "Gato" };
export const sizeLabel: Record<Size, string> = {
  small: "Pequeño",
  medium: "Mediano",
  large: "Grande",
};
export const statusLabel: Record<AnimalStatus, string> = {
  draft: "Borrador",
  available: "Disponible",
  in_process: "En proceso",
  adopted: "Adoptado",
  unavailable: "No disponible",
};

export const requestStatusLabel: Record<RequestStatus, string> = {
  received: "Recibida",
  in_review: "En revisión",
  interview: "Entrevista",
  approved: "Aprobada",
  rejected: "Rechazada",
  formalized: "Formalizada",
};

/** Cambios de estado permitidos desde cada estado de solicitud. */
export const requestTransitions: Record<RequestStatus, RequestStatus[]> = {
  received: ["in_review", "rejected"],
  in_review: ["interview", "approved", "rejected"],
  interview: ["approved", "rejected"],
  approved: ["formalized", "rejected"],
  rejected: [],
  formalized: [],
};

export function sexLabel(sex: Sex, species: Species): string {
  if (species === "dog") return sex === "male" ? "Macho" : "Hembra";
  return sex === "male" ? "Macho" : "Hembra";
}

export function ageLabel(months: number): string {
  if (months < 12) return months === 1 ? "1 mes" : `${months} meses`;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const y = years === 1 ? "1 año" : `${years} años`;
  return rest === 0 ? y : `${y} y ${rest} ${rest === 1 ? "mes" : "meses"}`;
}

export type AgeGroup = "puppy" | "young" | "adult";
export const ageGroupLabel: Record<AgeGroup, string> = {
  puppy: "Cachorro",
  young: "Joven",
  adult: "Adulto",
};

export function ageGroup(months: number): AgeGroup {
  if (months < 12) return "puppy";
  if (months < 48) return "young";
  return "adult";
}

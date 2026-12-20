export type Species = "dog" | "cat";
export type Size = "small" | "medium" | "large";
export type Sex = "male" | "female";
export type MediaType = "photo" | "video";
/** `draft` y `unavailable` no se muestran al público; `adopted` tampoco en el catálogo. */
export type AnimalStatus = "draft" | "available" | "in_process" | "adopted" | "unavailable";
export type PhotoTone = "olive" | "blush" | "cream" | "brown";

export interface AnimalMedia {
  id: string;
  url: string;
  type: MediaType;
  mimeType: string;
  sizeBytes: number;
  position: number;
  createdAt?: string;
}

/** Forma que el frontend espera de la API (/api/animals). */
export interface Animal {
  id: string;
  name: string;
  species: Species;
  breed: string;
  sex: Sex;
  ageMonths: number;
  size: Size;
  temperament: string[];
  description: string;
  vaccinated: boolean;
  sterilized: boolean;
  status: AnimalStatus;
  /** Color del marcador de posición mientras no haya fotos reales. */
  tone: PhotoTone;
  /** URLs de fotos ordenadas por posición. */
  photos: string[];
  /** Fotos y videos ordenados por posición. */
  media: AnimalMedia[];
}

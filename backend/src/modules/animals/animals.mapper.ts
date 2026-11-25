import type { Animal, AnimalPhoto } from '@prisma/client';

export type AnimalRow = Animal & { photos: AnimalPhoto[] };

const TONES = ['olive', 'blush', 'cream', 'brown'] as const;

/** Color estable de marcador mientras el animal no tenga foto (lo usa el frontend). */
function toneFor(id: string): (typeof TONES)[number] {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return TONES[hash % TONES.length];
}

/** Forma de la API: igual a `Animal` del frontend, más `photos`. Nunca se devuelve la fila cruda. */
export function toAnimalResponse(a: AnimalRow) {
  return {
    id: a.id,
    name: a.name,
    species: a.species.toLowerCase() as 'dog' | 'cat',
    breed: a.breed ?? '',
    sex: a.sex.toLowerCase() as 'male' | 'female',
    ageMonths: a.ageMonths,
    size: a.size.toLowerCase() as 'small' | 'medium' | 'large',
    temperament: a.temperament,
    description: a.description,
    vaccinated: a.vaccinated,
    sterilized: a.sterilized,
    status: a.status.toLowerCase() as 'draft' | 'available' | 'in_process' | 'adopted' | 'unavailable',
    tone: toneFor(a.id),
    photos: [...a.photos].sort((x, y) => x.position - y.position).map((p) => p.url),
  };
}

export type AnimalResponse = ReturnType<typeof toAnimalResponse>;

import { z } from 'zod';

// Valores en minúsculas y en inglés: son los mismos que usa el frontend (src/types/animal.ts).
export const speciesSchema = z.enum(['dog', 'cat']);
export const sexSchema = z.enum(['male', 'female']);
export const sizeSchema = z.enum(['small', 'medium', 'large']);
export const animalStatusSchema = z.enum(['draft', 'available', 'in_process', 'adopted', 'unavailable']);
export const ageGroupSchema = z.enum(['puppy', 'young', 'adult']);

export const idParamSchema = z.uuid();

export const publicListQuerySchema = z.object({
  species: speciesSchema.optional(),
  size: sizeSchema.optional(),
  age: ageGroupSchema.optional(),
});
export type PublicListQuery = z.infer<typeof publicListQuerySchema>;

export const adminListQuerySchema = z.object({
  status: animalStatusSchema.optional(),
});
export type AdminListQuery = z.infer<typeof adminListQuerySchema>;

const animalFields = {
  name: z.string().trim().min(2).max(80),
  species: speciesSchema,
  breed: z.string().trim().max(80).optional(),
  sex: sexSchema,
  ageMonths: z.number().int().min(0).max(360),
  size: sizeSchema,
  temperament: z.array(z.string().trim().min(1).max(40)).max(8).default([]),
  description: z.string().trim().min(20).max(2000),
  vaccinated: z.boolean().default(false),
  sterilized: z.boolean().default(false),
  status: animalStatusSchema.default('draft'),
};

export const createAnimalSchema = z.object(animalFields);
export type CreateAnimal = z.infer<typeof createAnimalSchema>;

/** Cualquier subconjunto; un campo presente debe ser válido y `null` se rechaza. */
export const updateAnimalSchema = z.object(animalFields).partial();
export type UpdateAnimal = z.infer<typeof updateAnimalSchema>;

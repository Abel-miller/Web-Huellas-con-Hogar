import { z } from 'zod';

export const requestStatusSchema = z.enum([
  'received',
  'in_review',
  'interview',
  'approved',
  'rejected',
  'formalized',
]);

export const idParamSchema = z.uuid();

/** Código de seguimiento, por ejemplo HCH-7K3M9Q. */
export const trackingCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^HCH-[A-Z0-9]{6}$/, 'Código de seguimiento no válido');

export const createRequestSchema = z.object({
  animalId: z.uuid(),
  applicantName: z.string().trim().min(3).max(120),
  phone: z.string().trim().regex(/^\+?[\d\s-]{7,20}$/, 'Teléfono no válido'),
  email: z.email().max(120),
  housingType: z.string().trim().min(1).max(60),
  hasOtherPets: z.boolean().default(false),
  petExperience: z.string().trim().max(1000).default(''),
  message: z.string().trim().max(1000).default(''),
  /** Sin consentimiento explícito no se registra la solicitud (privacidad del acta). */
  consentAccepted: z.literal(true, { error: 'Debes aceptar la política de privacidad' }),
});
export type CreateRequest = z.infer<typeof createRequestSchema>;

export const listRequestsQuerySchema = z.object({
  status: requestStatusSchema.optional(),
});
export type ListRequestsQuery = z.infer<typeof listRequestsQuerySchema>;

export const changeStatusSchema = z.object({ status: requestStatusSchema });
export type ChangeStatus = z.infer<typeof changeStatusSchema>;

export const addNoteSchema = z.object({ body: z.string().trim().min(3).max(2000) });
export type AddNote = z.infer<typeof addNoteSchema>;

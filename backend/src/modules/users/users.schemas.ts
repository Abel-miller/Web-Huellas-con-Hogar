import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.email().max(120).transform((v) => v.toLowerCase()),
  name: z.string().trim().min(2).max(80),
  role: z.enum(['admin', 'staff']).default('staff'),
  password: z.string().min(10, 'La contraseña debe tener al menos 10 caracteres').max(200),
});
export type CreateUser = z.infer<typeof createUserSchema>;

export const idParamSchema = z.uuid();

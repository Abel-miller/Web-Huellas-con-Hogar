import { z } from 'zod';

export const loginSchema = z.object({
  email: z.email().max(120),
  // Sin reglas de longitud al iniciar sesión: contraseñas anteriores deben seguir funcionando.
  password: z.string().min(1).max(200),
});
export type Login = z.infer<typeof loginSchema>;

import { z } from 'zod';

/** Variables de entorno validadas al arrancar. Si falta una requerida, la app no inicia. */
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  BACKEND_PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL es obligatoria'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET debe tener al menos 32 caracteres'),
  JWT_EXPIRES_IN: z.string().default('8h'),
  /** Orígenes permitidos, separados por comas. */
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  /** Por defecto, la documentación se publica solo fuera de producción. */
  SWAGGER_ENABLED: z.stringbool().optional(),
  SHELTER_NOTIFY_EMAIL: z.string().optional(),
  STORAGE_DRIVER: z.enum(['local']).default('local'),
  STORAGE_LOCAL_PATH: z.string().min(1).default('./uploads'),
});

export type Env = z.infer<typeof envSchema>;

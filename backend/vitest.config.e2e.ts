import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    // Se fijan antes de importar la app: ConfigModule valida el entorno al arrancar.
    env: {
      NODE_ENV: 'test',
      DATABASE_URL: 'postgresql://test:test@localhost:5432/test',
      JWT_SECRET: 'clave-solo-para-pruebas-de-al-menos-32-caracteres',
      CORS_ORIGIN: 'http://localhost:3000',
    },
  },
});

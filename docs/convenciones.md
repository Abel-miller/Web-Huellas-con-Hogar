# Convenciones de trabajo

## Git

- Rama principal: `main` (protegida). Integración continua en `develop`.
- Ramas por tarea: `feat/<area>-<descripcion>`, `fix/<area>-<descripcion>`, `docs/<tema>`.
  Ejemplo: `feat/backend-animals-crud`.
- Commits cortos y claros, en español, en imperativo: `Agrega filtro por especie`.
- Todo cambio entra por Pull Request con al menos una revisión de otro integrante.

## Código

- TypeScript estricto en frontend y backend.
- Formato con Prettier y reglas con ESLint (se configuran al inicializar cada proyecto).
- Nombres de archivos en `kebab-case`; componentes React en `PascalCase`.
- Identificadores de código en inglés (`animals`, `adoption-requests`); textos visibles al usuario en español.

## API

- Prefijo `/api`. Recursos en plural: `/api/animals`, `/api/adoption-requests`.
- Respuestas de error con formato único: `{ statusCode, message, error }`.
- Validación de entrada en el servidor siempre, aunque el frontend ya valide.

## Base de datos

- Todo cambio de esquema va como migración versionada en `database/prisma/migrations/`. Nunca se edita la base a mano.
- Nombres de tablas en `snake_case` y plural.

## Definición de terminado

- Cumple el criterio de aceptación acordado con el refugio.
- Probado (automático o manual documentado en `docs/pruebas/`).
- Sin errores de lint ni de compilación.
- Revisado en Pull Request y documentado si cambia un contrato (API, esquema, variables de entorno).

## Seguridad

- Nunca subir `.env` ni claves. Usar `.env.example` para documentar variables.
- No registrar datos personales de adoptantes en logs.

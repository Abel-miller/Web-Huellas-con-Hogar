# AGENTS.md (backend)

Este backend usa **NestJS 12**, más nuevo que lo que muchos modelos y tutoriales conocen. Antes de escribir código, consulta la documentación oficial indexada en <https://docs.nestjs.com/llms.txt>.

Lo que más cambia respecto a Nest 10 y 11:

- **ESM puro:** los imports relativos terminan en `.js`; no existe `__dirname` (usa `import.meta.dirname`).
- **Vitest**, no Jest: mocks con `vi.fn()`.
- **Validación con esquemas Zod:** `@Body({ schema })`, `@Param('id', { schema })`, `@Query({ schema })` y `StandardSchemaValidationPipe`. No uses `class-validator`.
- **Autenticación y permisos con paquetes oficiales:** `@nestjs/authentication` (guard global, `@Public()`, `@CurrentUser()`, `PasswordHasher`, `TokenService`) y `@nestjs/authorization` (`@Policy()`, `@Can()`, `@Can.Anyone()`). Las rutas sin declaración quedan **denegadas**.
- Prisma con **un solo** `PrismaService`; el esquema vive en `../database/prisma/schema.prisma`.

Reglas del proyecto (ver `README.md`):

- Controladores solo HTTP; reglas en servicios; consultas en repositorios; respuestas siempre por un mapper (nunca filas crudas).
- Los servicios lanzan excepciones de Nest (`NotFoundException`, `ConflictException`...).
- No registrar datos personales de adoptantes en logs.
- La plataforma no decide adopciones: cada cambio de estado lo hace una persona.
- Cambios en el esquema de datos: avisar a la Persona B y crear una migración (`npm run db:migrate`).

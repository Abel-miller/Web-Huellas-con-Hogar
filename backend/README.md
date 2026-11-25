# Backend · API REST (Persona A)

NestJS 12 (ESM) + TypeScript + Prisma (PostgreSQL). El esquema de datos vive en `../database/prisma/schema.prisma` y es responsabilidad de Persona B.

## Puesta en marcha

Requisitos: Node 20.19 o superior y PostgreSQL (con Docker: `docker compose up -d db` desde la raíz).

```powershell
cd backend
copy ..\.env.example ..\.env        # y edita los valores (ver abajo)
npm install
npm run db:generate                 # genera el cliente de Prisma
npm run db:deploy                   # aplica las migraciones a la base de datos
npm run build
npm run seed                        # crea el primer administrador (ver .env)
npm run start:dev
```

- API: `http://localhost:4000/api` · Documentación Swagger: `http://localhost:4000/docs` (solo fuera de producción).
- Salud: `GET /health` (vivo) y `GET /ready` (base de datos disponible).

> **npm:** con la versión 11.4 de npm la instalación falla con `Cannot read properties of null (reading 'edgesOut')` (error del propio npm con las dependencias de Nest 12). Soluciones: actualizar npm (`npm i -g npm@latest`) o ejecutar `npx npm@latest install`.

### Variables de entorno (`../.env`)

| Variable | Para qué |
|---|---|
| `DATABASE_URL` | Conexión a PostgreSQL |
| `JWT_SECRET` | Firma de sesiones. **Mínimo 32 caracteres**; si es más corta, la app no arranca. Genera una con `node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"` |
| `JWT_EXPIRES_IN` | Duración de la sesión (por defecto `8h`) |
| `CORS_ORIGIN` | Orígenes permitidos, separados por comas |
| `SWAGGER_ENABLED` | Fuerza activar o desactivar `/docs` |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | Primer administrador (solo para `npm run seed`) |
| `SEED_SAMPLE_DATA` | `true` carga animales de ejemplo si no hay ninguno |

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run start:dev` | Servidor con recarga |
| `npm run build` / `npm run start:prod` | Compila y ejecuta `dist/main.js` |
| `npm test` | Pruebas unitarias |
| `npm run test:e2e` | Pruebas de la API con base de datos simulada |
| `npm run lint` | oxlint con tipos |
| `npm run db:migrate` | Crea una migración nueva (desarrollo) |
| `npm run db:deploy` | Aplica migraciones (producción) |
| `npm run seed` | Datos iniciales |

## Endpoints

Todos con prefijo `/api` (salvo `/health` y `/ready`). Los valores (`dog`, `in_process`...) son los mismos que usa el frontend.

**Públicos**

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/animals?species=&size=&age=` | Animales publicados (disponibles o en proceso) |
| GET | `/animals/:id` | Ficha de un animal publicado |
| POST | `/adoption-requests` | Envía una solicitud. Devuelve `{ trackingCode }`. Límite: 5 por minuto por IP |
| GET | `/adoption-requests/track/:code` | Estado de una solicitud por su código (sin datos personales) |

**Panel** (requieren `Authorization: Bearer <token>`)

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/login` | Devuelve el token. Límite: 5 por minuto por IP |
| GET | `/auth/me` | Usuario actual |
| GET / POST / PATCH | `/admin/animals`, `/admin/animals/:id` | Gestión de animales, incluidos borradores |
| GET | `/admin/adoption-requests?status=` | Bandeja con indicador de "fuera de plazo" |
| GET | `/admin/adoption-requests/:id` | Detalle con notas e historial |
| PATCH | `/admin/adoption-requests/:id/status` | Cambia el estado (solo transiciones válidas) |
| POST | `/admin/adoption-requests/:id/notes` | Agrega una nota interna |
| GET | `/admin/reports/summary` | Indicadores del acta |
| GET / POST | `/admin/users` | Usuarios del panel. **Solo administradores** |

## Estructura

```
src/
├── main.ts                 Arranque
├── configure-app.ts        Prefijo, validación, CORS, helmet, Swagger (compartido con las pruebas)
├── app.module.ts           Compone módulos; sin lógica propia
├── seed.ts                 Datos iniciales
├── config/env.schema.ts    Variables de entorno validadas con Zod
├── prisma/                 Único cliente de base de datos
├── common/                 Utilidades sin dependencias (días laborables, errores de Prisma)
└── modules/
    ├── auth/               Login y verificación del token
    ├── users/              Personal del refugio y roles
    ├── animals/            Catálogo público y gestión
    ├── adoption-requests/  Solicitudes, estados, notas, historial
    ├── notifications/      Avisos (por ahora solo registra el evento)
    ├── reports/            Indicadores del acta
    ├── health/             /health y /ready
    └── photos/             PENDIENTE
```

Cada módulo sigue el patrón `*.module.ts`, `*.controller.ts` (solo HTTP), `*.service.ts` (reglas), `*.repository.ts` (consultas), `*.schemas.ts` (validación con Zod) y `*.mapper.ts` (forma de la respuesta). **Nunca se devuelve una fila de la base de datos tal cual**: siempre pasa por un mapper, así no se filtran hashes ni columnas internas.

## Reglas de negocio que ya están implementadas

- **La plataforma no decide adopciones.** Los estados solo cambian por una acción del personal, y solo por transiciones válidas (`request-status.ts`). Cada cambio queda en el historial con quién y cuándo.
- **Primera respuesta.** El primer cambio de estado fija `firstResponseAt`, base del indicador "responder en máximo 3 días laborables" (cuenta lunes a viernes, en hora de Ecuador, sin feriados).
- **Consentimiento.** Sin `consentAccepted: true` no se registra la solicitud.
- **Animal acompaña a la solicitud.** Aprobar una solicitud pone al animal "en proceso"; formalizarla lo pone "adoptado".
- **Solo se puede solicitar un animal disponible.**
- **Privacidad.** Los datos de adoptantes solo salen en rutas `/admin`. La consulta pública por código devuelve únicamente estado y nombre del animal. Los logs no llevan datos personales.
- **Permisos.** Las rutas están cerradas por defecto: cada una debe declarar `@Public()`, `@Can.Anyone()` (cualquier personal) o una política. Los usuarios solo los gestiona un administrador.

## Pendiente

- **`photos`:** subida y orden de fotos (hay que decidir dónde se guardan en producción).
- **`notifications`:** envío real de correo al refugio y confirmación al adoptante (hoy solo registra el evento).
- **Pruebas contra PostgreSQL real:** las pruebas actuales usan la base simulada; falta al menos una pasada de integración con una base real.
- **Dockerfile y despliegue** (`../infra`), a cargo de Persona B.
- Cambiar de contraseña, desactivar usuarios y renovar sesión (hoy el token dura `JWT_EXPIRES_IN` y luego se vuelve a iniciar sesión).

## Convenciones de Nest 12 en este proyecto

La versión de Nest es más nueva que la mayoría de la documentación que circula. Referencia oficial indexada: <https://docs.nestjs.com/llms.txt>. Lo que cambia:

- Es **ESM**: los imports relativos terminan en `.js` y no existe `__dirname` (usa `import.meta.dirname`).
- Pruebas con **Vitest**: los mocks son `vi.fn()`, no `jest.fn()`.
- Validación con **esquemas Zod** (`@Body({ schema })`), no con clases de `class-validator`.
- Autenticación con los paquetes oficiales `@nestjs/authentication` y `@nestjs/authorization`, no Passport.

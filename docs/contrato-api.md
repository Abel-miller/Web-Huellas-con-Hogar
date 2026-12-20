# Contrato entre el frontend y la API

Guía para conectar `frontend/` con `backend/`. La conexión la hace la **Persona A (backend)**; el equipo de frontend revisa los Pull Requests porque tocan `frontend/`.

## Idea general

Todas las páginas del frontend piden sus datos a funciones de `frontend/src/lib/api/`. Hoy esas funciones devuelven datos de ejemplo (`mock-animals.ts`, `mock-requests.ts`). **Conectar significa cambiar el interior de esas funciones por llamadas a la API, sin tocar las páginas** (salvo las diferencias de la lista de abajo).

- URL base: `NEXT_PUBLIC_API_URL` (en local, `http://localhost:4000/api`).
- Interruptor: con `NEXT_PUBLIC_USE_MOCKS=true` las funciones siguen usando los datos de ejemplo. Así el sitio funciona aunque la API esté apagada y el diseño puede seguir avanzando. Agregar la variable a `.env.example`.
- Errores de la API: siempre `{ statusCode, message, error }` (ver `docs/convenciones.md`).
- Documentación viva de la API: `http://localhost:4000/docs` (Swagger).

## Función por función

### Sitio público (sin sesión)

| Función (`src/lib/api/`) | La usa | Endpoint | Notas |
|---|---|---|---|
| `getAnimals()` | Inicio, álbum | `GET /animals` | Ya filtra a disponibles y en proceso. Acepta `?species=&size=&age=`. |
| `getAnimal(id)` | Ficha | `GET /animals/:id` | Devuelve 404 si no está publicado: la página ya muestra «no encontrado». |
| `submitAdoptionRequest(input)` | Cupón | `POST /adoption-requests` | Mismos campos. `consentAccepted` debe ser `true`. Responde `{ trackingCode }` (formato `HCH-XXXXXX`). Límite: 5 por minuto por IP. |
| *(falta)* `trackRequest(code)` | Seguimiento (pantalla pendiente) | `GET /adoption-requests/track/:code` | Solo estado y nombre del animal, sin datos personales. |

### Panel (con sesión: `Authorization: Bearer <token>`)

| Función | La usa | Endpoint | Notas |
|---|---|---|---|
| *(falta)* `login(email, password)` | Ingreso | `POST /auth/login` | Ver «Sesión» abajo. Límite: 5 por minuto por IP. |
| `getAllAnimals()` | Panel · Animales | `GET /admin/animals` | Incluye borradores y adoptados. |
| `getAnyAnimal(id)` | Panel · Editar animal | `GET /admin/animals/:id` | |
| *(falta)* crear y editar animal | `AnimalForm` | `POST /admin/animals`, `PATCH /admin/animals/:id` | Conectado en `frontend/src/app/api/admin/animales/**`. |
| *(implementado)* fotos y videos | `AnimalMediaManager` | `GET /admin/animals/:animalId/media`, `POST /admin/animals/:animalId/media`, `PATCH /admin/animals/:animalId/media/reorder`, `DELETE /admin/animals/:animalId/media/:mediaId` | `multipart/form-data` (campo `file`). Validación por *magic bytes*: JPG/PNG/WebP (10 MiB), MP4/WebM/MOV (50 MiB), máx. 10 archivos y 2 videos por animal. Archivos servidos en `/uploads/*`. |
| `getRequests()` | Resumen, Solicitudes | `GET /admin/adoption-requests?status=` | **Cambia la forma**, ver diferencia 1. |
| `getRequest(id)` | Detalle de solicitud | `GET /admin/adoption-requests/:id` | Misma forma que `AdoptionRequest`, más `animalName`. |
| *(falta)* cambiar estado | `RequestDetail` | `PATCH /admin/adoption-requests/:id/status` | Solo transiciones válidas; el servidor fija `firstResponseAt`. |
| *(falta)* agregar nota | `RequestDetail` | `POST /admin/adoption-requests/:id/notes` | |
| `computeMetrics()` + `getNow()` | Resumen, Reportes | `GET /admin/reports/summary` | **Cambia**, ver diferencia 2. |

Los puntos `TODO(Dev 2)` del código marcan dónde va cada llamada: `LoginForm.tsx`, `AnimalForm.tsx`, `RequestDetail.tsx` y los tres archivos de `src/lib/api/`.

## Diferencias que hay que resolver

1. **Bandeja de solicitudes.** El frontend espera la solicitud completa (con notas e historial). La API devuelve un resumen por fila (`toSummary` en `backend/src/modules/adoption-requests/adoption-requests.mapper.ts`): `id, trackingCode, applicantName, animalId, animalName, status, createdAt, firstResponseAt, overdue, waitingBusinessDays`. Hay que crear un tipo `RequestSummary` en `src/types/request.ts` y usarlo en la bandeja y en «Últimas solicitudes». El detalle sigue usando `AdoptionRequest`.
2. **Indicadores.** Resumen y Reportes los calculan hoy en el navegador (`src/lib/metrics.ts`) con una fecha simulada (`getNow()`). Con la API se usan los de `GET /admin/reports/summary`. Los nombres cambian:

   | Frontend hoy | API |
   |---|---|
   | `vigentes` | `activeProfiles` |
   | `overdue` (lista) | `overdueRequests` (número). La lista sale de la bandeja filtrando `overdue: true`. |
   | `formalized` | `formalizedAdoptions` |
   | `totalRequests`, `newRequests`, `respondedInTimePct`, `byStatus` | iguales |

   La API también devuelve `goals` (metas del acta); úsalas en lugar de las constantes de `reportes/page.tsx`.
3. **Fotos.** La API ya devuelve `photos: string[]` en cada animal. Agregar `photos` al tipo `Animal` (`src/types/animal.ts`) y que `AnimalPhoto` muestre la primera foto cuando exista. Si no hay fotos, sigue el dibujo de marcador con `tone`.
4. **Identificadores.** Los datos de ejemplo usan IDs legibles (`max`, `luna`). La API usa UUID. Las rutas `/animales/[id]` funcionan igual, pero hay que revisar enlaces escritos a mano.

## Sesión del panel

`POST /auth/login` responde `{ accessToken, expiresIn, user }` en el cuerpo. Propuesta:

1. Un route handler de Next.js (`src/app/api/sesion/route.ts`) recibe el correo y la contraseña, llama a la API y guarda `accessToken` en una **cookie httpOnly, Secure y SameSite=Lax**. El token nunca queda accesible desde JavaScript del navegador.
2. Las páginas del panel (componentes de servidor) leen la cookie y llaman a la API con `Authorization: Bearer`.
3. `src/proxy.ts` redirige a `/admin/login` si no hay cookie.
4. «Cerrar sesión» borra la cookie.
5. Si la API responde 401 (token vencido), se borra la cookie y se vuelve al ingreso.

Con esto el backend no necesita cambios para la sesión; solo `CORS_ORIGIN` debe incluir `http://localhost:3000`.

## Cómo probar la conexión

1. Levantar la base de datos y el backend (`backend/README.md`), con `SEED_SAMPLE_DATA=true` para tener animales.
2. En `frontend/.env.local`: `NEXT_PUBLIC_API_URL=http://localhost:4000/api` y `NEXT_PUBLIC_USE_MOCKS=false`. Next.js no lee el `.env` de la raíz.
3. `npm run dev` en `frontend/` y recorrer: álbum → ficha → cupón → código; ingreso al panel → la solicitud nueva aparece en la bandeja → cambiar estado → nota → Reportes.
4. Quitar el aviso «Modo demostración» del panel (`DemoNotice`) y el de datos de ejemplo del sitio (`SampleNotice`) solo cuando todo lo anterior funcione.

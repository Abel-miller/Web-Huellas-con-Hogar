# Huellas con Hogar

Plataforma web de adopción responsable del **Refugio Animal Patitas Seguras** (código PAH-2026-01).
Catálogo público de animales, formulario de solicitud y panel administrativo para el personal.

> La plataforma apoya el proceso de adopción. **No decide automáticamente quién adopta**: siempre revisa una persona.

## Estructura del repositorio

```
Patitas-Seguras-Main/
├── frontend/      Frontend · UI/UX y sitio web (Next.js + TypeScript + Tailwind)
├── backend/       Persona A · API REST (NestJS + TypeScript)
├── database/      Persona B · Modelo de datos, migraciones y seeds (PostgreSQL + Prisma)
├── infra/         Persona B · Docker, nginx, despliegue
├── docs/          Documentación: arquitectura, convenciones, diseño, acta
├── .github/       Plantillas de PR y workflows de CI
├── docker-compose.yml   Entorno local (base de datos + servicios)
└── .env.example         Variables de entorno de ejemplo
```

Cada carpeta principal tiene su propio `README.md` con sus reglas y primeros pasos.

## Quién hace qué

| Área | Carpeta | Responsable | Qué le toca ahora |
|---|---|---|---|
| UI/UX y frontend | `frontend/` | PM con el equipo de frontend | Pantalla de seguimiento, subida de fotos, pulido |
| Backend (API) | `backend/` | Persona A | Conectar el frontend con la API, fotos, correo |
| Base de datos y DevOps | `database/`, `infra/`, `.github/` | Persona B | Entorno con Docker, datos semilla, despliegue |

- **Tareas:** cada una es una issue en GitHub, agrupada por fase (milestones F1 a F4): [issues del proyecto](https://github.com/Abel-miller/Web-Huellas-con-Hogar/issues).
- **Mapa visual:** abre [docs/mapa-del-proyecto.html](docs/mapa-del-proyecto.html) en el navegador. Muestra los roles, las pantallas, las llamadas a la API y el reparto por fases.
- **Conectar el frontend con la API:** [docs/contrato-api.md](docs/contrato-api.md).
- **Detalle del reparto:** [docs/reparto-equipo.md](docs/reparto-equipo.md).

## Documentación

- [Arquitectura](docs/arquitectura.md)
- [Convenciones de trabajo](docs/convenciones.md)
- [Reparto del equipo](docs/reparto-equipo.md)
- [Paleta de colores](docs/diseno/paleta-colores.md)
- [Modelo de datos (borrador)](database/docs/modelo-datos.md)

## Hitos (según el acta)

| Hito | Fecha límite |
|---|---|
| Inicio y levantamiento | 30 nov 2026 |
| Diseño y validación | 18 dic 2026 |
| Desarrollo y pruebas | 31 ene 2027 |
| Carga, capacitación y lanzamiento | 15 feb 2027 |
| Revisión de resultados | 16 abr 2027 |

## Cómo abrir el proyecto en tu computadora

### Requisitos

- [Node.js](https://nodejs.org) 20.19 o superior (`node -v` para revisar).
- [Git](https://git-scm.com).
- [Docker Desktop](https://www.docker.com/products/docker-desktop/), solo si vas a usar la base de datos (backend y DevOps).

### 1. Traer el proyecto

```powershell
git clone https://github.com/Abel-miller/Web-Huellas-con-Hogar.git
cd Web-Huellas-con-Hogar
copy .env.example .env
```

El archivo `.env` es tuyo y **nunca se sube** (ya está en `.gitignore`). Ahí van las claves de tu máquina.

### 2a. Solo el frontend (sin base de datos)

El sitio y el panel funcionan con datos de ejemplo, así que no necesitas el backend para trabajar en el diseño.

```powershell
cd frontend
npm install
npm run dev
```

Abre `http://localhost:3000` (sitio) o `http://localhost:3000/admin` (panel, acepta cualquier correo y contraseña en modo demostración).

### 2b. Todo junto (base de datos, API y frontend)

1. Base de datos, desde la raíz: `docker compose up -d db`
2. API: sigue la «Puesta en marcha» de [backend/README.md](backend/README.md). Queda en `http://localhost:4000/api` y su documentación en `http://localhost:4000/docs`.
3. Frontend: los pasos de 2a. Para que use la API en lugar de los datos de ejemplo, crea `frontend/.env.local` con `NEXT_PUBLIC_API_URL=http://localhost:4000/api` y `NEXT_PUBLIC_USE_MOCKS=false` (cuando la conexión esté hecha; ver [docs/contrato-api.md](docs/contrato-api.md)).

> Si `npm install` falla con `Cannot read properties of null (reading 'edgesOut')`, es un error de npm 11.4: usa `npx npm@latest install`.

## Cómo trabajamos

1. **Toma una issue** de tu área y asígnatela en GitHub.
2. **Crea una rama** desde `develop` con el nombre de la tarea:
   ```powershell
   git checkout develop
   git pull
   git checkout -b feat/backend-conectar-album
   ```
   Formato: `feat/<area>-<tarea>`, `fix/<area>-<tarea>` o `docs/<tema>` (ver [docs/convenciones.md](docs/convenciones.md)).
3. **Haz commits cortos** en español: `Conecta el álbum con GET /animals`.
4. **Sube la rama y abre un Pull Request hacia `develop`.** Escribe `Cierra #<número de issue>` en la descripción.
5. **Otra persona lo revisa.** Nadie aprueba su propio Pull Request ni sube directo a `main` o `develop`.
6. `develop` pasa a `main` cuando una fase está probada.

Reglas que evitan choques:

- Cada quien trabaja en su carpeta. Si necesitas cambiar algo de otra área, avisa en la issue.
- Solo la Persona B cambia `database/prisma/schema.prisma`, siempre con una migración nueva.
- Si cambias un endpoint, actualiza Swagger y [docs/contrato-api.md](docs/contrato-api.md) en el mismo Pull Request.
- Nunca subas `.env`, contraseñas ni claves.

## Alcance excluido (no construir sin aprobación del Sponsor)

Apps nativas, pagos o donaciones, logística de entrega, historia clínica, decisión automática de adopción, verificación legal de adoptantes, migración masiva de archivos. El chat con IA y WhatsApp quedan para una fase posterior, sujetos a control de cambios.

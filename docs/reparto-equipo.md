# Reparto del equipo

Rol de gestión: **PM** (Daddy Abel Acacho Yangari). Los tres desarrolladores forman el Project Core Team (PCT).

> Escribe aquí el nombre de cada persona. En los comentarios del código, `TODO(Dev 2)` es tarea de la Persona A y `TODO(Dev 1)` del frontend.

| Rol | Nombre | Área |
|---|---|---|
| Frontend | _por definir_ | UI/UX y frontend |
| Persona A | _por definir_ | Backend |
| Persona B | _por definir_ | Base de datos y DevOps |

## Frontend · UI/UX (`frontend/`)

- Wireframes y prototipo en Figma; paleta, tipografía y componentes base.
- Páginas públicas y del panel administrativo.
- Diseño móvil primero y accesibilidad (WCAG AA).
- Consumir la API del backend; no acceder a la base de datos.

## Persona A · Backend (`backend/`)

- API REST con los módulos de `docs/arquitectura.md`.
- Autenticación, roles, validación de datos y manejo de errores.
- Subida de fotos, envío de correos y antispam.
- Documentación de la API (Swagger/OpenAPI) publicada para Frontend.

## Persona B · Base de datos y DevOps (`database/`, `infra/`)

- Modelo de datos, migraciones y datos de prueba (seeds).
- Respaldos y restauración probada.
- Docker, despliegue, dominio, HTTPS, CI/CD en `.github/workflows/`.
- Pruebas automáticas end to end y reportes de indicadores junto con Persona A.

## Acuerdos de coordinación

1. Persona B entrega el esquema inicial de la BD primero; Persona A lo consume.
2. Persona A publica los endpoints (aunque devuelvan datos de ejemplo) para que Frontend avance en paralelo.
3. Nadie sube directo a `main`: rama por tarea y Pull Request revisado por otro integrante.
4. Reunión corta dos veces por semana; el PM da seguimiento a alcance, tiempo y riesgos.
5. Todo cambio que altere alcance, plazo, presupuesto o privacidad requiere aprobación escrita del Sponsor.

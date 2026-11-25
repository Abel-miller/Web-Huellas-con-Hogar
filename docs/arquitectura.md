# Arquitectura

## Vista general

```
Navegador (móvil / PC)
        │
        ▼
frontend/  Next.js + TypeScript + Tailwind      (Frontend)
        │  HTTP / JSON (NEXT_PUBLIC_API_URL)
        ▼
backend/   NestJS + TypeScript, API REST        (Persona A)
        │  Prisma Client
        ▼
database/  PostgreSQL 16 + Prisma               (Persona B)

Servicios externos: correo (SMTP/Resend), almacenamiento de fotos
Despliegue: Docker + nginx + HTTPS              (Persona B, carpeta infra/)
```

## Principios

- Capas separadas: el frontend nunca habla con la base de datos, solo con la API.
- Un solo lenguaje (TypeScript) para que el equipo pueda ayudarse entre sí.
- Contrato primero: Persona A publica la API (OpenAPI/Swagger) y Frontend trabaja contra ella con datos de ejemplo.
- Secretos solo en variables de entorno, nunca en el repositorio.
- Entornos: desarrollo, pruebas (staging) y producción.

## Módulos del backend (`backend/src/modules/`)

| Módulo | Responsabilidad |
|---|---|
| `auth` | Login del personal, JWT, roles |
| `users` | Usuarios del panel y roles (administrador, colaborador) |
| `animals` | CRUD de animales, estados, filtros públicos |
| `photos` | Subida y orden de fotos |
| `adoption-requests` | Solicitudes, estados, notas internas, historial |
| `notifications` | Correo al refugio y confirmación al adoptante |
| `reports` | Indicadores del acta (tiempos de respuesta, perfiles vigentes, adopciones) |
| `health` | Endpoint de salud para monitoreo |

## Pantallas

**Públicas:** inicio, catálogo, ficha del animal, cómo adoptar, formulario de solicitud, confirmación, seguimiento, contacto, privacidad.
**Panel (`/admin`):** login, resumen, animales (lista y edición), solicitudes (bandeja y detalle), reportes, usuarios, configuración.

## Seguridad y privacidad

- El público solo lee animales con estado publicado; nunca solicitudes.
- Datos de adoptantes (incluido teléfono) visibles solo para personal autenticado.
- Consentimiento de privacidad registrado con fecha en cada solicitud.
- Antispam y límite de envíos en el formulario.
- HTTPS obligatorio en producción y respaldos automáticos de la base de datos.

## Preparado para fases futuras

El chat con IA y WhatsApp no están en el alcance base. El modelo de datos ya guarda teléfono y consentimiento, y existe el módulo `notifications`, de modo que sumarlos no exige rehacer nada.

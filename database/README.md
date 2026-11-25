# Base de datos y DevOps (Persona B)

PostgreSQL 16 + Prisma.

## Estructura

```
database/
├── prisma/
│   ├── schema.prisma         Modelo de datos (borrador inicial)
│   └── migrations/           Migraciones versionadas
├── seeds/                    Datos de prueba (animales, usuario admin de desarrollo)
├── scripts/                  Respaldo y restauración
└── docs/modelo-datos.md      Explicación del modelo
```

Despliegue e infraestructura viven en `../infra/` (Docker, nginx) y `../.github/workflows/` (CI).

## Reglas

- Todo cambio de esquema es una migración versionada. No se modifica la base a mano.
- El esquema es el contrato con el backend: avisar a Persona A antes de cambiarlo.
- Los respaldos automáticos y su restauración deben probarse al menos una vez antes del lanzamiento.
- Los datos de prueba nunca incluyen datos personales reales.

## Primeros pasos

```powershell
docker compose up -d db
```

La migración inicial ya existe (`prisma/migrations/20261124000000_init`, generada desde el esquema). Para aplicarla, desde `backend/`:

```powershell
npm run db:deploy
```

Para cambios futuros del esquema: editar `schema.prisma`, avisar a Persona A y crear la migración con `npm run db:migrate` (desde `backend/`).

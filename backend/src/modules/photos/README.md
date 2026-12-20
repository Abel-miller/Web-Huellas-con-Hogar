# photos (módulo de fotos y videos)

Subida, listado, orden y borrado de fotos y videos de un animal (`AnimalPhoto` en el esquema, con `type: PHOTO | VIDEO`).

## Endpoints (autenticados `@Can.Anyone()`)

- `GET /api/admin/animals/:animalId/media` — lista ordenada por `position`.
- `POST /api/admin/animals/:animalId/media` — `multipart/form-data`, campo `file`.
- `PATCH /api/admin/animals/:animalId/media/reorder` — `{ mediaIds: string[] }` (transaccional).
- `DELETE /api/admin/animals/:animalId/media/:mediaId` — elimina registro, compacta posiciones y borra archivo (`204`).

## Límites y validación

- Validación binaria por *magic bytes* (no solo extensión ni `Content-Type`).
- Fotos: `image/jpeg`, `image/png`, `image/webp` — máx. **10 MiB**.
- Videos: `video/mp4`, `video/webm`, `video/quicktime` — máx. **50 MiB**.
- Cupo por animal: máx. **10 archivos** en total, máx. **2 videos**.

## Almacenamiento

- Desacoplado mediante el puerto `MEDIA_STORAGE` (`media-storage.port.ts`).
- Implementación local (`LocalMediaStorage`) en `STORAGE_LOCAL_PATH/animals/:animalId/:uuid.:ext`, servida en `/uploads/*` con soporte `Range` para streaming de video y `Cross-Origin-Resource-Policy: cross-origin`.
- Para producción con almacenamiento de objetos (S3 / R2), basta con agregar un adaptador nuevo sin tocar el servicio ni los controladores.

# photos (pendiente)

Subida, orden y borrado de fotos de un animal (`AnimalPhoto` en el esquema).

Decisiones que faltan antes de implementarlo:

- Dónde se guardan en producción (disco del servidor, o un servicio de almacenamiento de objetos).
- Límites: tipos permitidos, tamaño máximo y cantidad por animal.
- Cómo se sirven (URL pública, y si se redimensionan).

La API de animales ya devuelve `photos: string[]` ordenado por posición, y el frontend ya la espera.

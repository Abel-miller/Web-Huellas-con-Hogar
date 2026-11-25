# Modelo de datos (borrador)

Definición técnica en `../prisma/schema.prisma`. Sujeto a validación con el refugio en la fase de diseño.

## Entidades

| Entidad | Propósito |
|---|---|
| `User` | Personal del refugio con acceso al panel (rol administrador o colaborador) |
| `Animal` | Perfil de un animal: datos, carácter, estado y publicación |
| `AnimalPhoto` | Fotos de un animal, con orden |
| `AdoptionRequest` | Solicitud de adopción con datos del solicitante y consentimiento |
| `RequestNote` | Notas internas del personal sobre una solicitud |
| `RequestStatusHistory` | Cada cambio de estado, quién y cuándo (trazabilidad del acta) |
| `Faq` | Preguntas frecuentes editables |

## Estados

- **Animal:** `DRAFT` → `AVAILABLE` → `IN_PROCESS` → `ADOPTED` (o `UNAVAILABLE`).
- **Solicitud:** `RECEIVED` → `IN_REVIEW` → `INTERVIEW` → `APPROVED` o `REJECTED` → `FORMALIZED`.

## Indicadores del acta

- **Tiempo de respuesta:** se calcula con `AdoptionRequest.createdAt` y `firstResponseAt`.
- **Perfiles vigentes:** animales con estado `AVAILABLE` o `IN_PROCESS`.
- **Solicitudes completas:** solicitudes con todos los campos obligatorios y consentimiento.
- **Adopciones formalizadas:** solicitudes en estado `FORMALIZED`.

## Privacidad

- `phone` y `email` del solicitante son datos personales: acceso solo para personal autenticado.
- `consentAcceptedAt` es obligatorio para crear una solicitud.
- Fuera de alcance: historia clínica. `Animal` solo guarda datos básicos de salud (vacunado, esterilizado).

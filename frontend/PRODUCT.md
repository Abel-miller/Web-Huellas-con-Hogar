# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Familias y personas de la ciudad de Loja, Ecuador**, que buscan adoptar un perro o un gato. Llegan casi siempre desde el celular. Su trabajo: encontrar un animal que encaje con su hogar, entender cómo adoptar y enviar la solicitud.
- **Personal del Refugio Animal Patitas Seguras** (3 responsables capacitados). Usan el panel para cargar y actualizar perfiles de animales y revisar solicitudes, con la meta de responder en máximo 3 días laborables.

## Product Purpose

"Huellas con Hogar" es la plataforma web de adopción responsable del Refugio Animal Patitas Seguras. Reúne en un solo lugar los perfiles vigentes de animales rescatados, explica el proceso de adopción y registra las solicitudes para revisión humana, con trazabilidad desde la consulta hasta la decisión.

Éxito (acta PAH-2026-01): lanzamiento aceptado al 15 feb 2027; al menos 30 perfiles cargados; 80% de las solicitudes nuevas registradas en la plataforma y 80% respondidas en máximo 3 días laborables durante los primeros 60 días; adopciones formalizadas comparadas con la línea base del refugio.

## Positioning

Es el canal propio del refugio, no un marketplace ni una red social: perfiles verificados por el personal, un proceso explicado con claridad y una persona del refugio detrás de cada respuesta. **La plataforma apoya el proceso; nunca decide automáticamente quién adopta.**

## Operating Context

- Antes, la información estaba dispersa en publicaciones y mensajes: las familias no encontraban perfiles vigentes y el personal respondía consultas repetidas a mano.
- Flujo: catálogo → ficha del animal → solicitud → revisión del personal (recibida, en revisión, entrevista, aprobada o rechazada, formalizada).
- El personal trabaja con el panel en el refugio; necesita ver de inmediato qué solicitudes llevan más de 3 días sin respuesta.

## Capabilities and Constraints

- Frontend Next.js 16 + Tailwind v4 (`frontend/`), API NestJS 12 (`backend/`), PostgreSQL con Prisma (`database/`).
- Incluido: sitio responsivo, catálogo y fichas, formulario de solicitud, panel con acceso restringido, guía de usuario, capacitación.
- Excluido (acta): apps nativas, pagos o donaciones, logística de entrega, historia clínica, decisión automática de adopción, verificación legal de adoptantes, migración masiva de archivos, campañas publicitarias continuas.
- Chat con IA y WhatsApp: fase posterior, sujetos a control de cambios.
- Presupuesto techo USD 4.500.

## Brand Commitments

- Nombre del producto: **Huellas con Hogar**. Organización: **Refugio Animal Patitas Seguras**.
- Voz: **tú, cálida y cercana** ("Conoce a los animales", "envía tu solicitud").
- Mascota de marca: **un perro y un gato juntos**.
- El usuario fijó una referencia de branding con paleta amarillo mantequilla, azul cielo, granate profundo y crema, y un logotipo manuscrito con huellas sobre las letras (ver DESIGN.md cuando exista).

## Evidence on Hand

- Acta de constitución del proyecto (`../../Acta_Constitucion_Plataforma_Adopcion_Animal.pdf`).
- **No hay** fotografías reales de animales todavía: las entrega el refugio con autorización. No inventar animales reales, testimonios, cifras de adopciones ni datos de contacto.
- Dirección, teléfono, correo, horario y política de privacidad: pendientes de confirmar con el refugio.

## Product Principles

1. Una persona decide: la interfaz nunca sugiere que la adopción es automática.
2. Claridad antes que persuasión: cada familia debe entender el proceso y qué pasa después de enviar.
3. Primero el celular: Loja llega desde el teléfono.
4. Verdad sobre los animales: solo datos aprobados por el refugio.
5. El personal responde a tiempo: el panel pone por delante lo que lleva más de 3 días sin respuesta.

## Accessibility & Inclusion

- Contraste WCAG AA, navegación por teclado y foco visible (el acta reserva presupuesto para pruebas de accesibilidad).
- Respetar "reducir movimiento" en todas las animaciones.
- Textos en español claro, sin tecnicismos.

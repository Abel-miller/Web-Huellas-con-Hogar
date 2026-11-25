---
version: 1
slug: "src-app-publico-page-tsx"
primary_target: "src/app/(publico)/page.tsx"
related_targets: ["src/app/(publico)/animales/page.tsx","src/app/(publico)/animales/[id]/page.tsx"]
---

# Inicio (sitio público) · Huellas con Hogar

Modo: Persuade. Construcción: code-led. Motivo: el plan gratuito de Higgsfield rechaza todos los modelos ("Requires basic plan or higher"), así que no hubo bocetos ni ronda de comps; registrado en .impeccable/config.local.json (buildPath code, solo esta máquina). El valor del equipo en config.json sigue siendo la respuesta del usuario (comp).

Público: familias de Loja desde el celular. Acción: abrir un cromo y enviar "Quiero conocerlo". Prueba: animales reales del refugio (hoy datos de ejemplo, etiquetados); nunca cifras, testimonios ni contactos inventados.

Decisión: el usuario delegó la elección ("sigue") sin elegir en la página; se construye la dirección asignada por el sorteo.

## Direction contract

THESIS: El catálogo del refugio es el álbum de cromos que toda familia lojana llenó: cada animal es un cromo numerado y adoptar es darle su lugar en casa. Rechaza la plantilla de adopción (foto grande de perro y fila de tarjetas iguales).

OWN-WORLD: Tintas planas sin degradados: granate #530100 como tinta y campos de portada, crema #F5F2EC como papel del álbum, amarillo #FDDE86 reservado a lo disponible y a la acción principal, azul cielo #AFCFFD para la estructura del álbum (pestañas, franjas de lámina, manchas), café #7A3430 en la ilustración y como texto secundario: es la quinta tinta fijada por el usuario y reemplaza a los grises (tinta restringida), con contraste 7.9:1 sobre el papel. Cromos troquelados con borde blanco grueso y sombra de despegue, numerados "Nº", estados como sellos de goma. Rotulación Grandstander, texto Figtree.

STORY: La familia entiende que cada cromo es un animal real que espera, cree que una persona revisa cada solicitud, y abre un cromo para pedir conocerlo.

FIRST VIEWPORT: Escritorio: el álbum abierto en un solo lomo; página izquierda, portada granate (el logotipo vive en la cabecera y no se repite en la portada), la pareja mascota y "Un hogar para cada patita" con el botón amarillo "Ver los cromos"; página derecha, Lámina 1 en crema con pestañas de especie y cuatro cromos que se abren. Móvil: la portada (titular, acción, mascota pequeña) y, asomando abajo, las pestañas y la primera fila de cromos.

FORM: Álbum de cromos, posición 7 de 7 en mi lista, seed:352c09a3367a29f1. Interacción insignia: el cromo que se pega (entrada escalonada que asienta) y se despega al pasar el cursor; gramática de movimiento: pegar, despegar, sellar.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Pendiente

- Mascota y logotipo dibujados en SVG; reemplazables por versión generada si se activa la generación de imágenes.
- Fotos reales de los animales: las entrega el refugio.

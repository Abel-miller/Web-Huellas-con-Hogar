---
name: Huellas con Hogar
description: El álbum de cromos de los perros y gatos del Refugio Animal Patitas Seguras, en Loja.
colors:
  paper: "#f5f2ec"
  card: "#ffffff"
  ink: "#530100"
  cocoa: "#7a3430"
  butter: "#fdde86"
  sky: "#afcffd"
  success: "#2e7d32"
  warning: "#8f5e12"
  danger: "#b3261e"
  info: "#2563a8"
typography:
  display:
    fontFamily: "Grandstander, Figtree, ui-sans-serif, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1
  headline:
    fontFamily: "Grandstander, Figtree, ui-sans-serif, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.1
  title:
    fontFamily: "Grandstander, Figtree, ui-sans-serif, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Grandstander, Figtree, ui-sans-serif, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.25
  stamp:
    fontFamily: "Grandstander, Figtree, ui-sans-serif, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 800
    letterSpacing: "0.08em"
rounded:
  stamp: "8px"
  field: "12px"
  photo: "14px"
  cromo: "22px"
  card: "28px"
  pill: "9999px"
spacing:
  cromo-inset: "10px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.butter}"
  button-primary-lg:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-inverse:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-inverse-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  cromo:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.cromo}"
    padding: "{spacing.cromo-inset}"
  cromo-number-available:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  cromo-number:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  stamp:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "2px 10px"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
  species-tab:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "6px 14px"
  species-tab-hover:
    backgroundColor: "{colors.sky}"
  status-available:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "2px 12px"
  status-in-process:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "2px 12px"
  status-adopted:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "2px 12px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
---

# Design System: Huellas con Hogar

## Overview

**Creative North Star: "El álbum de cromos"**

El catálogo del refugio es el álbum de cromos que toda familia lojana llenó de niña. Cada animal es un cromo numerado («Nº 01») con borde blanco troquelado, pegado en una lámina de papel crema; la portada y la contraportada son de cartón granate; los estados se imprimen con sellos de goma. Adoptar es darle a ese cromo su lugar en casa. El sistema se lee como un objeto impreso y querido, no como una tienda: tintas planas, contornos granate de 2px, rotulación redondeada hecha a mano.

La densidad es generosa y táctil en el sitio público (cromos grandes, pasajes tranquilos de texto) y más compacta en el panel del refugio, que comparte tintas y tipografía pero cambia el álbum por tablas y filtros. El movimiento tiene tres verbos y solo tres: **pegar** (el cromo llega girado y asienta), **despegar** (se levanta al pasar el cursor) y **sellar** (el sello cae después de que el cromo se pega). La mascota, un perro y un gato juntos, saluda una vez y solo vuelve a moverse bajo el cursor.

La construcción fue guiada por código: no se entrega ningún ráster. Los retratos de los animales y la mascota son SVG dibujados en las tintas de la marca, a la espera de las fotografías reales del refugio, que se colocarán dentro del mismo marco del cromo.

**Key Characteristics:**
- Cinco tintas fijadas por la referencia de branding del usuario, planas y sin degradados.
- El cromo troquelado (borde blanco, número «Nº», sombra de despegue) como unidad del catálogo.
- Estados impresos como sellos de goma: solo tinta, doble filete, sin papel de fondo.
- Rotulación Grandstander para todo lo que se lee como letrero; Figtree para leer.
- Movimiento pegar / despegar / sellar, completamente apagado con «reducir movimiento».

## Colors

Una tinta restringida de cinco colores sobre papel crema: granate para escribir, café para susurrar, amarillo para lo que se puede tomar ahora y cielo para la estructura del álbum.

### Primary
- **Granate de tinta** (ink): el color del texto, de todos los contornos, del anillo de foco y de los campos de portada (portada del inicio, contraportada del pie, barra lateral del panel). Es la tinta con la que se imprime todo el álbum.

### Secondary
- **Amarillo mantequilla** (butter): reservado a dos cosas, lo disponible ahora (número del cromo disponible, insignia «Disponible») y la acción principal de la pantalla (el botón primario). También pinta el logotipo sobre granate y la selección de texto.

### Tertiary
- **Azul cielo** (sky): la estructura del álbum. Fondo de la lámina (al 45%), banda de «Así se completa una adopción», hover de pestañas y enlaces de navegación, insignia «En proceso», mancha detrás de la mascota sobre granate.

### Neutral
- **Papel del álbum** (paper): fondo de página y de las láminas; texto sobre granate.
- **Borde troquelado** (card): el blanco del cromo, de los campos de formulario, de las pestañas y de la tarjeta de cierre.
- **Café rojizo** (cocoa): texto secundario, metadatos del cromo, ilustración. Reemplaza a los grises; contraste 7.9:1 sobre el papel.
- **Estados del panel** (success, warning, danger, info): solo en el panel del refugio y en mensajes de error. Nunca decoran el sitio público.

### Named Rules
**The Butter Is Earned Rule.** El amarillo aparece solo en lo disponible y en una acción principal por pantalla. Si algo amarillo no se puede adoptar ni pulsar como acción principal, está mal.

**The No Grey Rule.** No hay grises. Lo secundario se escribe en café (cocoa) o en granate con opacidad (`ink/15` a `ink/55` para filetes y bordes de reposo).

**The Flat Ink Rule.** Tintas planas, sin degradados en ninguna superficie, ilustración ni botón.

## Typography

**Display Font:** Grandstander 600/700/800 (con Figtree y sans-serif del sistema)
**Body Font:** Figtree (con ui-sans-serif, system-ui)

**Character:** Grandstander es la rotulación redondeada, hecha a mano, del logotipo y de las letras del álbum; Figtree es un texto cálido y claro en pantallas de celular. Todo lo que funciona como letrero (titulares, botones, etiquetas, pestañas, números de cromo, sellos) va en Grandstander; todo lo que se lee de corrido va en Figtree.

### Hierarchy
- **Display** (800, 2.5rem móvil a 3.75rem escritorio, 1): el titular de portada, «Un hogar para cada patita», con ancho máximo de 13ch.
- **Headline** (800, 2.25rem a 3rem, 1.1): títulos de sección («Así se completa una adopción», «Hay un cromo esperándote»), y el pasaje humano hasta 3.75rem.
- **Title** (700, 1.4rem compacto / 1.65rem, ajustado): nombre del animal en el cromo; pasos de adopción a 1.5rem.
- **Body** (400, 1.05rem a 1.125rem, 1.625): texto de portada y pasajes; párrafos limitados a unos 30 a 65ch.
- **Label** (700, 0.875rem a 1rem): botones, pestañas, número «Nº», navegación, etiquetas de campo.
- **Stamp** (800, 0.875rem, 0.08em, mayúsculas): solo dentro del sello de goma.

### Named Rules
**The Letrero Rule.** Grandstander rotula, Figtree cuenta. Ningún párrafo en Grandstander; ningún botón en Figtree.

**The Uppercase Is a Stamp Rule.** Las mayúsculas espaciadas existen solo dentro del sello de goma. No se usan para rótulos sobre títulos ni para etiquetas.

**The Tabular Number Rule.** Los números del álbum (Nº del cromo, pasos, contadores, códigos de solicitud) usan cifras tabulares.

## Layout

Contenedor máximo de 1280px (`max-w-7xl`) con márgenes laterales de 12 a 20px en móvil; los pasajes de lectura se estrechan a 1024px. El inicio abre como un álbum en un solo lomo: en escritorio, una rejilla de tres columnas (portada 1fr, lomo granate de 16px, lámina 1.12fr) dentro de un contenedor redondeado de 28px con sombra de despegue; en móvil, la portada se apila y la lámina asoma debajo.

Las láminas son rejillas de cromos de una columna en móvil y dos desde 640px, con 16px de separación dentro de un marco granate de 2px sobre cielo al 45%. Las pestañas de especie se apoyan sobre el borde superior de la lámina como pestañas de carpeta. Las secciones respiran con 64 a 112px verticales; los pasos de adopción bajan en móvil y avanzan a la derecha desde 768px, unidos por un rastro de huellas.

El panel del refugio usa una barra lateral granate de 16rem fija desde 768px (horizontal y desplazable en móvil) y un área de trabajo de hasta 1152px.

## Elevation & Depth

La profundidad es física y tiene un solo origen: el cromo pegado en el papel. Hay dos sombras, ambas teñidas de granate, nunca negras. En reposo, el cromo y el botón primario están «pegados»; al pasar el cursor o recibir el foco, el cromo se «despega»: sube 6px, gira -1° y cambia a la sombra larga. Los contenedores que no son cromos (lámina, tarjeta de cierre, tablas del panel) son planos y se definen por contorno.

### Shadow Vocabulary
- **Pegado** (`box-shadow: 0 1px 2px rgb(83 1 0 / 0.14), 0 6px 14px -6px rgb(83 1 0 / 0.3)`): cromo en reposo, botón primario, esquina que se levanta.
- **Despegue** (`box-shadow: 0 3px 6px rgb(83 1 0 / 0.14), 0 22px 34px -12px rgb(83 1 0 / 0.42)`): cromo en hover/foco, álbum abierto del inicio, menú móvil.

### Named Rules
**The Only Stickers Lift Rule.** Solo lo que está pegado puede despegarse. La sombra pertenece al cromo, al álbum, al botón primario y al menú móvil que flota sobre la página; cualquier otra superficie se separa con un filete granate.

## Shapes

Formas redondeadas y blandas, como cartón troquelado. Los radios crecen con el tamaño del objeto: sello 8px, campo 12px, retrato 14px, cromo 22px, álbum y tarjetas 28px; botones, números, insignias y enlaces de navegación son píldoras completas. El contorno estándar es de 2px en granate (3px en los círculos de los pasos); los filetes internos del cromo son discontinuos (`ink/15`). Las pestañas de especie son rectángulos con esquinas superiores redondeadas (12px) y sin borde inferior. Las manchas orgánicas (detrás del retrato, en la esquina de la portada, detrás de la mascota) son la única silueta libre.

## Components

### Buttons
Píldoras de rotulación gruesa con contorno granate: se sienten como etiquetas adhesivas.
- **Shape:** píldora completa, contorno de 2px.
- **Primary:** amarillo con texto granate y sombra de pegado; 10px 20px (md) o 14px 28px (lg). Una por pantalla.
- **Hover / Focus:** se invierte a granate con texto amarillo en 300ms con curva expo; al pulsar baja 1px. El foco es un anillo granate de 3px separado 3px.
- **Secondary:** solo contorno granate; se llena de granate al pasar.
- **Inverse:** contorno y texto crema, para fondos granate; se llena de crema.
- **Ghost:** solo texto; fondo `ink/8` al pasar.

### Chips / Insignias
- **Style:** píldora con contorno de 2px y rotulación 700. Disponible en amarillo, En proceso en cielo, Adoptado en café con texto crema, No disponible en granate con texto crema, Borrador en blanco con texto café.
- **Filtros del panel:** píldoras blancas con anillo `ink/25`; la activa en granate.

### Cards / Containers
- **Corner Style:** cromo 22px con retrato interior de 14px; álbum y tarjeta de cierre 28px.
- **Background:** cromo en blanco sobre lámina cielo; tarjeta de cierre en blanco sobre papel.
- **Shadow Strategy:** ver Elevation & Depth; solo el cromo y el álbum llevan sombra.
- **Border:** contenedores no-cromo con 2px granate.
- **Internal Padding:** el cromo tiene un borde blanco de 10px alrededor del retrato.

### Inputs / Fields
- **Style:** fondo blanco, contorno de 2px en `ink/30`, radio 12px, 12px 16px de relleno, marcador en café al 70%.
- **Focus:** el contorno pasa a granate pleno (`ink/55` al pasar).
- **Error:** contorno en rojo de peligro y mensaje en negrita roja bajo el campo, anunciado como alerta.

### Navigation
- **Cabecera:** fija, papel al 95% con desenfoque leve y filete inferior `ink/10`; logotipo a la izquierda; enlaces en píldora con hover cielo; el botón primario «Ver los cromos» al final. En móvil, un botón circular abre un menú de 240px con radio 28px y sombra de despegue.
- **Pie:** la contraportada en granate, logotipo apilado en amarillo, encabezados de columna en amarillo, enlaces crema al 85%.
- **Panel:** barra lateral granate; el enlace activo es una placa de papel con texto granate.

### El cromo (componente insignia)
Retrato ilustrado o fotografía dentro de un marco blanco de 10px; número «Nº 01» en píldora arriba a la izquierda (amarillo si está disponible); sello «En proceso» arriba a la derecha, nunca sobre la cara; nombre en Grandstander, metadatos en café, filete discontinuo y la acción «Quiero conocerlo» o «Ver su historia» con flecha. Toda la superficie abre la ficha. Al entrar se pega (760ms, escalonado 70ms por posición); al pasar el cursor se despega y su esquina inferior derecha se levanta como papel.

### El sello de goma
Solo tinta: contorno de 2.5px más un segundo filete de 1.5px separado 2.5px, girado -11°, mayúsculas espaciadas. Sin papel de fondo. La tinta es granate sobre retratos claros y papel (`onDark`) sobre retratos oscuros (tono café), para mantener al menos 3:1 de contraste. Cae 500ms después de que su cromo se pega.

### Mascota y logotipo
El logotipo es rotulación Grandstander con la «o» de Hogar dibujada como huella; toma el color del texto que lo rodea. La mascota (perro y gato juntos) es un SVG plano en las cinco tintas; sobre granate lleva una mancha cielo detrás. Saluda dos o tres veces tras pegarse los cromos y solo repite en bucle mientras el cursor está encima.

## Do's and Don'ts

### Do:
- **Do** usar solo las cinco tintas de marca más el blanco del cromo en el sitio público; los colores de estado quedan para el panel y los errores.
- **Do** reservar el amarillo (butter) a lo disponible y a una acción principal por pantalla.
- **Do** contornear en granate a 2px y escribir lo secundario en café (cocoa), con contraste AA o mejor.
- **Do** mostrar los estados de un animal como sello de goma (en el cromo) o insignia en píldora (en fichas y panel).
- **Do** limitar el movimiento a pegar, despegar y sellar con la curva `cubic-bezier(0.16, 1, 0.3, 1)`, y dejar el contenido visible por defecto: las entradas mueven, nunca ocultan.
- **Do** apagar toda animación bajo `prefers-reduced-motion: reduce`.
- **Do** etiquetar los cromos de ejemplo y los retratos ilustrados como «Foto pendiente» hasta que el refugio entregue fotos reales.

### Don't:
- **Don't** usar degradados, grises ni sombras negras.
- **Don't** usar el amarillo como decoración, fondo de sección o realce de algo que no se puede adoptar.
- **Don't** dar sombra a superficies que no son cromos, el álbum, el botón primario o el menú móvil.
- **Don't** usar mayúsculas espaciadas fuera del sello, ni rótulos pequeños sobre los títulos.
- **Don't** poner el sello sobre la cara del animal ni darle un papel de fondo.
- **Don't** dejar la mascota en bucle continuo: saluda una vez y solo se mueve bajo el cursor.
- **Don't** inventar animales, cifras, testimonios ni contactos para llenar una lámina.

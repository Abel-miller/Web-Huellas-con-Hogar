# Paleta de colores · mundo "Álbum de cromos"

Paleta fijada por la referencia de branding del usuario (estilo "pët land"). Los valores se muestrearon directamente de la imagen. El sistema visual completo se documenta en `frontend/DESIGN.md`; los tokens viven en `frontend/src/styles/tokens.css`.

## Tintas de marca

| Nombre | Hex | Clase Tailwind | Uso |
|---|---|---|---|
| Papel | `#F5F2EC` | `paper` | Fondo del álbum (páginas) |
| Blanco troquel | `#FFFFFF` | `card` | Borde del cromo, superficies de formulario |
| Granate | `#530100` | `ink` | Texto, contornos, portada y contraportada |
| Café rojizo | `#7A3430` | `cocoa` | Texto secundario e ilustración |
| Amarillo mantequilla | `#FDDE86` | `butter` | **Solo** lo disponible y la acción principal |
| Azul cielo | `#AFCFFD` | `sky` | Estructura del álbum: pestañas, láminas, franjas |

## Estados (panel y errores)

| Estado | Hex | Clase |
|---|---|---|
| Éxito | `#2E7D32` | `success` |
| Atención | `#8F5E12` | `warning` |
| Error | `#B3261E` | `danger` |
| Información | `#2563A8` | `info` |

## Reglas

- **Tintas planas:** sin degradados ni grises. Las variaciones son transparencias de la misma tinta.
- **Amarillo reservado:** marca lo disponible ahora y la acción principal; no se usa como decoración suelta.
- Texto sobre granate: papel o amarillo. Texto sobre amarillo, azul o papel: granate.
- Contrastes calculados: granate sobre papel ≈ 14:1, café sobre papel ≈ 7.9:1, granate sobre amarillo ≈ 11.8:1, granate sobre azul ≈ 9.7:1 (todos superan WCAG AA).
- Tipografía: Grandstander (rotulación y logotipo), Figtree (texto).

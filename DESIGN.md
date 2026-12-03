# DESIGN.md — Portafolio de Jesus Soto

Base: la identidad de **Marfil Labs** (estudio de Jesus) llevada a tonos azules y celestes.

## Principios
1. **Mostrar trabajo real, no decoración.** El hero es un collage de capturas reales de proyectos.
2. **Tipografía con carácter**: Anton condensada en mayúsculas para títulos, Figtree para leer.
3. **Sin patrones genéricos de IA**: nada de texto con degradado, brillos, avatares con aura,
   puntos "disponible" que parpadean, botones en degradado, emojis, tarjetas de iconos genéricas
   ni trío de "stats" en cajitas. Separadores finos en lugar de cajas.
4. **Todo centrado**, con medida de lectura corta (≤ 65ch).
5. **Movimiento con CSS moderno** y siempre opcional (`prefers-reduced-motion`).

## Color
| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `bg` | `#F1F4EF` marfil | `#05141F` tinta | Fondo |
| `surface` | `#FAFBF8` | `#0A2030` | Modal, superficies |
| `ink` | `#05141F` | `#F1F4EF` | Texto principal |
| `muted` | `#4B5B66` | `#9DB0BC` | Texto secundario |
| `frost` | `#EDF3F8` blanco azulado | `#081B29` | Fondos de sección (Sobre mí, Contacto, filas de Trayectoria) |
| `line` | `#D3DEE6` niebla azul | `#163550` | Separadores |
| `accent` | `#0F6B99` océano | `#5CC8F0` celeste | Enlaces, acciones |
| `navy` | `#003B5C` | `#003B5C` | Bloques de marca |
| `sky` | `#5CC8F0` | `#5CC8F0` | Acento sobre fondos oscuros (hero) |

Origen Marfil Labs → versión azul: ivory `#F1F4EF` (igual), ink `#051419` → `#05141F`,
navy `#003B5C` (igual), teal `#00656E` → `#0F6B99`, mist `#DCE7E1` → `#D3DEE6`,
lime `#7BA80E` → celeste `#5CC8F0`.

El hero es siempre oscuro (tinta) para que el collage y el nombre se lean en ambos temas.

## Tipografía
- Display y texto: **Space Grotesk** 700/400, `letter-spacing: -0.035em` en títulos.
- Mono: **JetBrains Mono** para la máquina de escribir, etiquetas y el logo `jesus.soto_`.
- `text-wrap: balance` en títulos, `pretty` en párrafos.
- Escala: hero `clamp(2.5rem, 7.5vw, 6rem)`, sección `clamp(2.75rem, 7vw, 5rem)`.

## Forma
- Radio: 6px (pequeño y preciso). Sin sombras decorativas; profundidad con capas de imagen.
- Proyectos: filas horizontales a todo el ancho; captura a la izquierda, panel azul (navy/océano alternos) a la derecha.
- El azul no domina: se alternan marfil (`bg`), blanco (`surface`) y blanco azulado (`frost`); navy queda para títulos, etiquetas de fecha, el footer y paneles puntuales.
- Sobre mí: collage de fotos (src/assets/about, ver LEEME.md) con ilustración de respaldo mientras falte la foto.
- Trayectoria: filas a todo el ancho, imagen a media pantalla y contenido al lado; los nodos van en la costura (src/assets/trayectoria).

## Idiomas
- Español en `/` e inglés en `/en/` (Astro i18n). Textos de interfaz en `src/i18n/ui.ts`; contenido en `src/data/cv.ts` (es) y `src/data/cv.en.ts` (en).

## Movimiento (CSS moderno)
- Hero: máquina de escribir "Hola, soy Jesus Soto" y frases rotativas (texto real en el DOM, sin saltos de layout).
- Títulos y bloques: `animation-timeline: view()` (revelado al hacer scroll).
- Frase de "Sobre mí": la tinta se rellena con el scroll (`background-clip: text` + view timeline).
- Proyecto → modal: View Transitions API (la imagen viaja de la tarjeta al modal).
- Trayectoria: la línea central se dibuja con el scroll, los nodos aparecen con un pulso, las imágenes se abren desde la costura y el texto sube en cascada.
- Títulos de sección: las palabras suben una tras otra al entrar en pantalla (`[data-split]`, scripts/animate.ts).
- Listas (stack, contacto, trimestres, etiquetas, datos, texto de proyectos): aparecen en cascada (`[data-stagger]`, "pop" con escala).
- Hero: foto, texto, botón y redes entran en secuencia al cargar; capturas de proyectos se abren al hacer scroll.
- Collage: tres filas en marquesina lenta, en sentidos alternos.

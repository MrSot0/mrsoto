# Flyer: desarrollo web (Jesús Soto)

Flyer para conseguir clientes: impreso (repartir o pegar) y en redes. El QR y el enlace llevan a **mrsoto.vercel.app**; el WhatsApp 0414-217-6981 va como segundo contacto.

## Archivos finales
| Archivo | Uso |
|---|---|
| `flyer-a4.pdf` | A4 vertical (210×297 mm), una página, fuentes incrustadas. Impresión en casa/oficina. QR de 34 mm. |
| `flyer-a4-imprenta.pdf` | Para imprenta: 216×303 mm (3 mm de sangrado por lado) con marcas de corte; el texto queda a ≥ 10 mm del corte. |
| `flyer-a5.pdf` | A5 (148×210 mm) para repartir en mano, con el contenido reorganizado. QR de 30 mm. |
| `flyer-instagram.png` / `@2x` | Feed de Instagram y WhatsApp, 1080×1350 (y 2160×2700). |
| `flyer-story.png` | Historias y estados, 1080×1920; arriba y abajo quedan libres las zonas que tapa la interfaz. |
| `preview-*.png` | Vistas de los PDF a 150 dpi (también sirven para verificar el QR). |

## Regenerar (un comando)
```bash
cd marketing/flyer
NODE_PATH=$(npm root -g) node build.cjs          # todo
NODE_PATH=$(npm root -g) node build.cjs a5       # solo un formato: a4 | a5 | ig | story
```
El script: 1) crea el QR (`qr.py`, navy sobre blanco con zona de silencio), 2) crea los iconos del stack desde `simple-icons` (`assets/tech.js`), 3) exporta PDF/PNG con Playwright y 4) comprueba con OpenCV que cada QR se lee y apunta a `https://mrsoto.vercel.app` (`verify_qr.py`; falla si no).

## Imágenes
- `assets/collage/`: capturas reales de los 9 proyectos (700 px, JPEG q70) para el collage del bloque oscuro (`assets/collage.js`).
- `assets/shiwca-0.jpg` y `assets/holy-mochi-1.jpg` (recortada en el teléfono): capturas destacadas.
- `assets/icons.js`: iconos de servicios de trazo fino, dibujados a mano (sin librerías de stock).
- `assets/avatar.jpg` ya no se usa (la foto se quitó a pedido).

## Fuentes de diseño
- `common.css`: colores, tipografías (Space Grotesk y JetBrains Mono desde `node_modules/@fontsource` del portafolio, con rutas `file://` absolutas) y componentes.
- `flyer-a4.html` (con `?bleed` añade sangrado y marcas de corte), `flyer-a5.html`, `flyer-instagram.html`, `flyer-story.html`. Se maquetan en mm; los formatos sociales usan `zoom` para llevar 210 mm a 1080 px.
- Para cambiar el enlace del QR edita `URL` en `qr.py` y `EXPECTED` en `verify_qr.py`.

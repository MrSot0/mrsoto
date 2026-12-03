# Tarjetas de presentación — Jesús Soto

85 × 55 mm, frente (marfil) + reverso (navy con QR a https://mrsoto.vercel.app). Teléfono/WhatsApp: 0414-217-6981 (formato local en ambas caras). Retícula de 5 mm en líneas de 0,15 mm: si la imprenta no garantiza líneas finas, pide prueba de color.

## Archivos
- `tarjeta.html` — fuente (cada cara mide 91 × 61 mm con 3 mm de sangrado; zona segura 4 mm).
- `qr.py` — genera `qr.svg` (navy, corrección M). `build.cjs` lo ejecuta.
- `build.cjs` — genera todo lo demás con Playwright.
- `tarjeta-imprenta.pdf` — para la imprenta: 2 páginas (frente, reverso) de 91 × 61 mm, fuentes incrustadas.
- `tarjetas-a4.pdf` — A4 con 10 tarjetas (2 × 5) y marcas de corte; pág. 1 frentes, pág. 2 reversos.
- `preview-frente.png`, `preview-reverso.png`, `preview-mockup.png` — para compartir.

## Regenerar
```
cd marketing/tarjetas
NODE_PATH=$(npm root -g) node build.cjs
```
Comprobar fuentes: `pdffonts tarjeta-imprenta.pdf` (deben ser CID TrueType, no Type 3).

## Impresión
- Cartulina 300–350 g, acabado mate (el navy y el QR se ven mejor sin brillo).
- Imprenta: enviar `tarjeta-imprenta.pdf` e indicar corte a 85 × 55 mm, a doble cara.
- En casa / centro de copiado: `tarjetas-a4.pdf` a doble cara, **volteo por el borde largo**, escala 100 % (“tamaño real”, sin ajustar a la página). Cortar por las marcas.
- Haz una prueba en papel normal: pon la hoja a contraluz y verifica que frentes y reversos coinciden; escanea el QR.

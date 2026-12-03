# Flyer: desarrollo web (Jesús Soto)

Archivos finales:
- `flyer-instagram.png` (1080×1350) y `flyer-instagram@2x.png` (2160×2700): feed de Instagram y WhatsApp.
- `flyer-story.png` (1080×1920): historias y estados (sin QR; deja libres arriba y abajo las zonas que tapa la interfaz).
- `flyer-a4.pdf`: A4 vertical para imprimir, una página, con las fuentes incrustadas. El QR mide unos 48 mm.
- `preview-a4.png`: vista previa del A4.

Fuente: `flyer.html` (un solo HTML; el formato se elige con `?f=ig`, `?f=story` o `?f=a4`) e imágenes en `assets/`.

## Regenerar

```bash
cd marketing/flyer
python3 qr.py                                  # QR de WhatsApp -> assets/qr-whatsapp.svg/.png
NODE_PATH=$(npm root -g) node build.cjs        # PNG y PDF
```

Las fuentes se cargan desde `node_modules/@fontsource` del portafolio (rutas `file://` absolutas en `flyer.html`).
Para cambiar el número o el mensaje del QR, edita `URL` en `qr.py`.

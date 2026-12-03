# Verifica que el QR de cada formato se pueda leer y apunte al portafolio.
# Lee las vistas previas (PDF renderizados a 150 dpi con pdftoppm) y las imágenes sociales.
import os, sys
import cv2

EXPECTED = "https://mrsoto.vercel.app"
FILES = ["preview-a4.png", "preview-a4-imprenta.png", "preview-a5.png", "flyer-instagram.png", "flyer-instagram@2x.png"]

det = cv2.QRCodeDetector()
ok = True
for f in FILES:
    if not os.path.exists(f):
        continue
    img = cv2.imread(f)
    data, pts, _ = det.detectAndDecode(img)
    how = "página completa"
    if not data:
        # reintenta con la mitad inferior izquierda (donde va el QR), escalada
        h, w = img.shape[:2]
        crop = img[h // 2:, : w // 2]
        data, pts, _ = det.detectAndDecode(cv2.resize(crop, None, fx=1.5, fy=1.5))
        how = "recorte"
    good = data == EXPECTED
    ok &= good
    extra = ""
    if good and pts is not None and f.startswith("preview"):
        # ancho del QR detectado en mm (150 dpi), solo los módulos, sin zona de silencio
        p = pts.reshape(-1, 2)
        px = max(p[:, 0]) - min(p[:, 0])
        if how == "recorte":
            px /= 1.5
        extra = f" · módulos ≈ {px / 150 * 25.4:.1f} mm"
    print(f"QR {f}: {'OK' if good else 'FALLA'} ({how}) -> {data!r}{extra}")
sys.exit(0 if ok else 1)

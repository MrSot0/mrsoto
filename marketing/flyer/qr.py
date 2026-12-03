# Genera el QR al portafolio (navy sobre blanco, zona de silencio de 4 módulos)
import qrcode

URL = "https://mrsoto.vercel.app"

qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=4, box_size=20)
qr.add_data(URL)
qr.make(fit=True)
m = qr.get_matrix()  # incluye el borde
n = len(m)
d = "".join(f"M{x},{y}h1v1h-1z" for y, row in enumerate(m) for x, v in enumerate(row) if v)
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" shape-rendering="crispEdges">'
       f'<rect width="{n}" height="{n}" fill="#fff"/><path fill="#003B5C" d="{d}"/></svg>')
open("assets/qr-portafolio.svg", "w").write(svg)
qr.make_image(fill_color="#003B5C", back_color="white").save("assets/qr-portafolio.png")
print("modulos con borde:", n)

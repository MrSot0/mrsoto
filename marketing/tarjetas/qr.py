"""Genera qr.svg (módulos navy, sin fondo; el fondo/zona de silencio lo pone la tarjeta)."""
import qrcode

URL = "https://mrsoto.vercel.app"
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0, box_size=1)
qr.add_data(URL)
qr.make(fit=True)
m = qr.get_matrix()
n = len(m)
d = "".join(f"M{x} {y}h1v1h-1z" for y, row in enumerate(m) for x, v in enumerate(row) if v)
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" shape-rendering="crispEdges">'
       f'<path fill="#003B5C" d="{d}"/></svg>')
open("qr.svg", "w").write(svg)
print(f"qr.svg: {n}x{n} módulos (versión {qr.version}) -> {URL}")

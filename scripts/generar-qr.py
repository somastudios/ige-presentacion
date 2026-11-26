"""Genera src/data/qr.ts con la matriz del código QR de la página oficial de IGE.

Requiere Python 3 con OpenCV (cv2) y numpy. Solo hace falta si cambia la URL:
    python3 scripts/generar-qr.py
"""
import pathlib
import cv2
import numpy as np

URL = "https://www.cdguzman.tecnm.mx/ingenieria-en-gestion-empresarial/"
ROOT = pathlib.Path(__file__).resolve().parent.parent

params = cv2.QRCodeEncoder_Params()
params.correction_level = cv2.QRCodeEncoder_CORRECT_LEVEL_M
img = cv2.QRCodeEncoder.create(params).encode(URL)

# Quita el margen que agrega OpenCV para quedarnos solo con los módulos.
dark = img < 128
rows = np.where(dark.any(axis=1))[0]
cols = np.where(dark.any(axis=0))[0]
m = dark[rows[0]:rows[-1] + 1, cols[0]:cols[-1] + 1]
size = m.shape[0]
assert m.shape[0] == m.shape[1], "La matriz QR debe ser cuadrada"

# Comprobación: se vuelve a dibujar con zona de silencio de 4 módulos y se decodifica.
quiet = 4
big = np.ones((size + 2 * quiet, size + 2 * quiet), dtype=np.uint8) * 255
big[quiet:quiet + size, quiet:quiet + size] = np.where(m, 0, 255)
big = cv2.resize(big, None, fx=12, fy=12, interpolation=cv2.INTER_NEAREST)
decoded, _, _ = cv2.QRCodeDetector().detectAndDecode(big)
assert decoded == URL, f"El QR no se decodificó bien: {decoded!r}"
cv2.imwrite(str(ROOT / "docs" / "qr-verificacion.png"), big)

# Un trazo por cada tramo horizontal de módulos oscuros.
parts = []
for y in range(size):
    x = 0
    while x < size:
        if m[y, x]:
            start = x
            while x < size and m[y, x]:
                x += 1
            parts.append(f"M{start} {y}h{x - start}v1h-{x - start}z")
        else:
            x += 1

out = ROOT / "src" / "data" / "qr.ts"
out.write_text(
    "// Generado con scripts/generar-qr.py (OpenCV QRCodeEncoder, corrección M). No editar a mano.\n"
    f"export const QR_URL = '{URL}';\n"
    f"export const QR_SIZE = {size};\n"
    f"export const QR_PATH = '{''.join(parts)}';\n",
    encoding="utf-8",
)
print(f"QR {size}x{size} módulos, verificado: {decoded}")

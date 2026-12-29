"""Separa o corredor e a sombra da foto do hero, para a tinta do título passar por baixo deles.
uso: python scripts/recortar-corredor.py entrada.png  -> public/fotos/hero.jpg e hero-corredor.webp"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
im = Image.open(sys.argv[1]).convert("RGB"); W, H = im.size
a = np.asarray(im).astype(float)
# região de interesse: corpo e sombra (coordenadas na foto de 1536 × 1024)
reg = Image.new("L", (W, H)); d = ImageDraw.Draw(reg)
d.polygon([(598, 440), (700, 440), (712, 320), (840, 310), (845, 440), (830, 480), (880, 590), (1080, 630), (1400, 690), (1535, 810), (1525, 870), (1400, 850), (1170, 810), (960, 690), (800, 655), (720, 580), (600, 520)], fill=255)
corpo = Image.new("L", (W, H)); ImageDraw.Draw(corpo).polygon([(598, 440), (700, 440), (712, 310), (845, 310), (845, 480), (875, 590), (872, 632), (800, 632), (770, 545), (700, 530), (600, 520)], fill=255)
fundo = np.asarray(im.filter(ImageFilter.GaussianBlur(2))).astype(float)
R = np.asarray(reg) > 0
borda = np.asarray(reg.filter(ImageFilter.MaxFilter(41))) > 0
ref = np.median(a[borda & ~R], axis=0); print("asfalto", ref)
dif = np.abs(fundo - ref).max(axis=2); lum = fundo.mean(axis=2)
ss = lambda x, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((x - lo) / (hi - lo), 0, 1))
croma = fundo.max(2) - fundo.min(2)
al_corpo = np.maximum(ss(dif, 14, 30), ss(croma, 16, 30)) * (np.asarray(corpo) > 0)
al_somb = ss(ref.mean() - lum, 12, 26) * R
al = np.maximum(al_corpo, al_somb)
m = Image.fromarray((al * 255).astype("uint8"))
# fecha furos pequenos dentro do corpo
m = m.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(.7))
o = im.copy(); o.putalpha(m); o.save("public/fotos/hero-corredor.webp", quality=88); im.save("public/fotos/hero.jpg", quality=88, progressive=True)
v = Image.new("RGB", (W, H), "#ff00ff"); v.paste(o, (0, 0), o); v.save(sys.argv[2]) if len(sys.argv) > 2 else None
# grão da tinta gasta: máscara ladrilhável
rng = np.random.default_rng(7); n = 512
def ruido(s):
    f = np.fft.fft2(rng.standard_normal((n, n))); k = np.hypot(*np.meshgrid(np.fft.fftfreq(n), np.fft.fftfreq(n)))
    r = np.real(np.fft.ifft2(f * np.exp(-(k * s) ** 2))); return (r - r.mean()) / r.std()
g = ss(ruido(5) * .75 + ruido(40) * .7, -1.75, -.95); g = .25 + .75 * g
z = np.zeros((n, n, 4), "uint8"); z[..., 3] = (g * 255).astype("uint8"); Image.fromarray(z, "RGBA").save("public/fotos/tinta.png", optimize=True)

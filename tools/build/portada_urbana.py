"""Portadas urbanas (estilo album) para el reel '2027 ven ya': foto graduada, sujetos recortados y titulo gigante detras."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *

SRC = sys.argv[1]          # foto original
CUT = sys.argv[2]          # recorte PNG (rembg) de la misma foto
OUT = sys.argv[3] if len(sys.argv) > 3 else "/tmp/urbana"
os.makedirs(OUT, exist_ok=True)
W, H, SAFE = 1080, 1920, 285
SCALE, TOP = 1.35, -218

def ramp(lum, stops):
    xs = [s[0] for s in stops]
    return np.stack([np.interp(lum, xs, [s[1][c] for s in stops]) for c in range(3)], -1)

GRADES = {
    "cian": [(0, (2, 8, 12)), (.35, (0, 60, 80)), (.7, (60, 190, 215)), (1, (210, 250, 255))],
    "bn": [(0, (0, 0, 0)), (.3, (25, 25, 25)), (.7, (190, 190, 190)), (1, (255, 255, 255))],
    "fuego": [(0, (6, 0, 0)), (.3, (70, 10, 6)), (.65, (215, 90, 50)), (1, (255, 225, 190))],
}

def grade(img, name, contrast=1.35, keep=0.0):
    a = np.array(ImageEnhance.Contrast(img.convert("RGB")).enhance(contrast)).astype(np.float32) / 255
    lum = (a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11)
    lum = np.clip((lum - .04) / .9, 0, 1) ** 1.1
    out = ramp(lum, GRADES[name])
    out = out * (1 - keep) + a * 255 * keep
    g = np.random.default_rng(3).normal(0, 9, lum.shape)[..., None]
    return np.clip(out + g, 0, 255)

def prep(name, keep):
    src = Image.open(SRC).convert("RGB")
    cut = Image.open(CUT).convert("RGBA")
    size = (int(src.width * SCALE), int(src.height * SCALE))
    src = src.resize(size, Image.LANCZOS); cut = cut.resize(size, Image.LANCZOS)
    bg = grade(src.filter(ImageFilter.GaussianBlur(5)), name, 1.2, keep) * 0.38
    yy = np.linspace(0, 1, bg.shape[0])[:, None, None]
    bg *= np.clip((yy - 0.12) / 0.3, 0.15, 1)  # oscurece el techo (aire, letrero)
    fg = grade(cut.convert("RGB").filter(ImageFilter.UnsharpMask(3, 120, 2)), name, 1.45, keep)
    alpha = np.array(cut.split()[-1])
    Image.fromarray(bg.astype(np.uint8)).save(f"/root/ig/photos/u-bg-{name}.jpg", quality=92)
    Image.fromarray(np.dstack([fg.astype(np.uint8), alpha])).save(f"/root/ig/photos/u-fg-{name}.png")
    return size

FIT = """<script>
document.querySelectorAll('[data-fit]').forEach(function(el){var w=+el.dataset.fit,s=400;el.style.fontSize=s+'px';
while(el.scrollWidth>w&&s>40){s-=2;el.style.fontSize=s+'px'}});
</script>"""

CSS_U = f"""
.head{{top:{SAFE+40}px}} .foot{{bottom:{SAFE+36}px}}
.brand{{display:flex;align-items:center;gap:16px}} .brand img{{width:44px;height:44px}}
.lay{{position:absolute;left:0;top:{TOP}px}}
.giant{{position:absolute;left:0;right:0;text-align:center;font-weight:900;line-height:.82;letter-spacing:-.045em;text-transform:uppercase;white-space:nowrap;display:inline-block;width:auto}}
.fade{{position:absolute;left:0;right:0;bottom:0;height:900px;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.75) 45%,#000 70%)}}
.btm{{position:absolute;left:64px;right:64px;bottom:{SAFE+110}px;z-index:6}}
.l1{{font-weight:900;font-size:64px;line-height:1;text-transform:uppercase;letter-spacing:-.01em}}
.l2{{font-weight:900;font-size:64px;line-height:1;text-transform:uppercase;color:{RED};letter-spacing:-.01em;margin-top:6px}}
.sm{{font-weight:600;font-size:30px;margin-bottom:16px;opacity:.9}}
.grain{{position:absolute;inset:0;opacity:.0}}
"""

def make(name, grade_name, giant, giant_color, giant_top, small, l1, l2, keep=0.0, giant_w=1040, extra="", echo=True):
    size = prep(grade_name, keep)
    w, h = size
    inner = f'<div class="lay"><img src="{photo("u-bg-" + grade_name + ".jpg")}" style="width:{w}px;height:{h}px;display:block;-webkit-mask-image:linear-gradient(180deg,#000 70%,transparent 95%)"></div>'
    if echo:
        for dy, op in ((-1, .35), (-2, .15)):
            inner += (f'<div class="giant" style="top:{giant_top}px;opacity:{op};color:transparent;'
                      f'-webkit-text-stroke:3px {giant_color}"><span data-fit="{giant_w}" style="display:inline-block;transform:translateY({dy*0.8}em)">{esc(giant)}</span></div>')
    inner += f'<div class="giant" style="top:{giant_top}px;color:{giant_color}"><span data-fit="{giant_w}" style="display:inline-block">{esc(giant)}</span></div>'
    inner += (f'<div class="lay"><img src="{photo("u-fg-" + grade_name + ".png")}" style="width:{w}px;height:{h}px;display:block;'
              f'-webkit-mask-image:linear-gradient(180deg,#000 75%,transparent 92%)"></div>')
    inner += '<div class="fade"></div>' + extra
    inner += header("Desde la nave")
    inner += f'<div class="btm"><div class="sm">{esc(small)}</div><div class="l1">{esc(l1)}</div><div class="l2">{esc(l2)}</div></div>'
    inner += footer(False)
    doc = page(inner, W, H, CSS_U + "html,body,.slide{background:#000!important}").replace("</body>", FIT + "</body>")
    return shoot(doc, f"{OUT}/{name}.jpg", W, H)

make("portada-urbana-1-prohibido", "cian", "Prohibido", RED, 480,
     "Ivox × Mandrov", "No apto", "para 2026")
make("portada-urbana-2-filtrado", "bn", "Filtrado", RED, 480,
     "Ivox × Mandrov", "Esto no", "debía salir")
make("portada-urbana-3-2027", "fuego", "2027", "#fff", 400,
     "Ivox × Mandrov", "Ya suena", "así.", keep=0.25, giant_w=1040)

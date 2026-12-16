"""Portada del reel '2027 ven ya' (demos). Reel 1080x1920, todo lo importante dentro del recorte 4:5 del grid."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *

OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/portada2027"
os.makedirs(OUT, exist_ok=True)
W, H = 1080, 1920
SAFE = 285  # (1920-1350)/2

EXTRA = f"""
.head{{top:{SAFE+40}px}}
.foot{{bottom:{SAFE+36}px}}
.body{{position:absolute;left:64px;right:64px;z-index:5}}
.brand{{display:flex;align-items:center;gap:16px}} .brand img{{width:44px;height:44px}}
.live{{display:inline-flex;align-items:center;gap:14px;background:rgba(11,10,16,.72);border:2px solid rgba(255,255,255,.18);
  padding:12px 22px;font-weight:800;font-size:24px;letter-spacing:.14em;text-transform:uppercase;border-radius:6px;margin-bottom:30px}}
.live b{{width:16px;height:16px;border-radius:50%;background:{RED};box-shadow:0 0 0 6px rgba(236,25,70,.25)}}
.player{{display:flex;align-items:center;gap:22px;margin-top:34px}}
.play{{flex:none;width:78px;height:78px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}}
.play i{{width:0;height:0;border-left:26px solid {BG};border-top:16px solid transparent;border-bottom:16px solid transparent;margin-left:7px}}
.wave{{display:flex;align-items:center;justify-content:space-between;height:70px;flex:1}}
.wave span{{width:7px;border-radius:4px;background:#fff}}
.time{{font-weight:700;font-size:24px;letter-spacing:.06em;opacity:.85}}
.year{{display:inline-block;text-transform:uppercase;background:{RED};padding:4px 22px 0;margin-top:16px;font-weight:900;font-size:150px;line-height:1.02;letter-spacing:-.02em}}
"""

import random

def wave(n=44, played=15, seed=7):
    r = random.Random(seed)
    out = []
    for i in range(n):
        h = int(14 + 56 * abs(r.gauss(0.5, 0.25)))
        h = min(h, 70)
        op = "1" if i < played else ".35"
        col = RED if i < played else "#fff"
        out.append(f'<span style="height:{h}px;background:{col};opacity:{op}"></span>')
    return "".join(out)


def make(name, img, pos, label, live, kicker, title, year, time="0:18"):
    inner = f'<div class="bgimg" style="background-image:url({photo(img)});background-position:{pos}"></div>'
    inner += ('<div class="shade" style="background:linear-gradient(180deg,rgba(11,10,16,.9) 0%,rgba(11,10,16,.55) 14%,'
              'rgba(11,10,16,0) 30%,rgba(11,10,16,.1) 45%,rgba(11,10,16,.88) 66%,#0B0A10 82%,#0B0A10 100%)"></div>')
    inner += header(label)
    inner += f'<div class="body" style="bottom:{SAFE+120}px">'
    inner += f'<div class="live"><b></b>{esc(live)}</div>'
    inner += f'<div class="kicker">{esc(kicker)}</div><div class="t" style="font-size:84px">{esc(title)}</div>'
    inner += f'<div class="year">{esc(year)}</div>'
    inner += f'<div class="player"><div class="play"><i></i></div><div class="wave">{wave()}</div><div class="time">{time}</div></div>'
    inner += "</div>" + footer(False)
    return shoot(page(inner, W, H, EXTRA), f"{OUT}/{name}.jpg", W, H)


make("portada-reel-2027-A", "BRZ06799GVM.jpg", "62% center", "Desde la nave",
     "Demos sin estrenar", "Lo que se está cocinando en el estudio", "Esto va a\nsonar en", "2027")
make("portada-reel-2027-B", "BRZ06812GVM.jpg", "38% center", "Desde la nave",
     "Escúchalo primero", "Demos que todavía no salen", "Adelanto\nexclusivo", "2027")


def make_fade(name, img, label, kicker, title, hl, tag=None, img_top=110, hl_size=96):
    inner = f'<div style="position:absolute;left:0;right:0;top:{img_top}px;height:1333px;background:url({photo(img)}) center/cover;'
    inner += ('-webkit-mask-image:linear-gradient(180deg,transparent 0%,rgba(0,0,0,.5) 9%,#000 20%,#000 50%,rgba(0,0,0,.45) 62%,transparent 74%)"></div>')
    inner += header(label)
    inner += f'<div class="body" style="bottom:{SAFE+120}px">'
    if tag:
        inner += f'<div class="live"><b></b>{esc(tag)}</div>'
    inner += f'<div class="kicker" style="font-weight:700;letter-spacing:.04em">{esc(kicker)}</div><div class="t" style="font-size:92px">{esc(title)}</div>'
    inner += f'<div class="year" style="font-size:{hl_size}px;padding:8px 20px 2px">{esc(hl)}</div>'
    inner += "</div>" + footer(False)
    return shoot(page(inner, W, H, EXTRA + "html,body,.slide{background:#000!important}"), f"{OUT}/{name}.jpg", W, H)


if os.path.exists(os.path.join(PHOTOS, "evox-mandrof-graded.jpg")):
    P = "evox-mandrof-graded.jpg"
    make_fade("portada-reel-2027-C", P, "Desde la nave", "Ivox × Mandrov", "No deberías\nescuchar esto", "todavía", tag="Archivo clasificado")
    make_fade("portada-reel-2027-D", P, "Desde la nave", "Ivox × Mandrov", "Perdón,\n2026", "llegamos antes", tag="Señal del futuro", hl_size=80)
    make_fade("portada-reel-2027-E", P, "Desde la nave", "Ivox × Mandrov", "¿A qué huele", "2027?", tag="Tu perfume", hl_size=130)

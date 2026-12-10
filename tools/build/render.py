#!/usr/bin/env python3
"""Plantillas Good Vibes -> PNG/JPG con Chrome headless."""
import html, os, subprocess, tempfile, base64

BUILD = os.path.dirname(os.path.abspath(__file__))
PHOTOS = os.path.expanduser("~/ig/photos")
RED = "#EC1946"
BG = "#0B0A10"


def img64(path):
    ext = path.rsplit(".", 1)[-1].lower()
    mime = "png" if ext == "png" else "jpeg"
    return f"data:image/{mime};base64," + base64.b64encode(open(path, "rb").read()).decode()


ICON = img64(os.path.join(BUILD, "assets/icon-white.png"))
CSS = f"""
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:var(--w);height:var(--h);overflow:hidden;background:{BG};font-family:Montserrat,sans-serif;color:#fff}}
.slide{{position:relative;width:var(--w);height:var(--h);overflow:hidden;background:{BG}}}
.bgimg{{position:absolute;inset:0;background-size:cover;background-position:center}}
.shade{{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,10,16,.55) 0%,rgba(11,10,16,0) 22%,rgba(11,10,16,.15) 45%,rgba(11,10,16,.92) 74%,{BG} 100%)}}
.side{{position:absolute;top:0;right:0;bottom:0;width:62%;background-size:cover;background-position:center;filter:grayscale(1) brightness(.75);-webkit-mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.85) 45%,#000 100%)}}
.head{{position:absolute;top:56px;left:64px;right:64px;display:flex;align-items:center;justify-content:space-between;font-weight:800;letter-spacing:.14em;font-size:22px;text-transform:uppercase;z-index:5}}
.head .brand{{display:flex;align-items:center;gap:20px}}
.head img{{width:52px;height:52px}}
.foot{{position:absolute;bottom:52px;left:64px;right:64px;display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:24px;z-index:5}}
.swipe{{display:flex;align-items:center;gap:18px;font-weight:800;letter-spacing:.1em}}
.swipe i{{display:inline-flex;width:64px;height:64px;border-radius:50%;background:{RED};align-items:center;justify-content:center;font-style:normal;font-size:30px}}
.body{{position:absolute;left:64px;right:64px;z-index:4}}
.kicker{{font-weight:600;font-size:30px;margin-bottom:18px;opacity:.95}}
.t{{font-weight:900;font-size:78px;line-height:.98;text-transform:uppercase;letter-spacing:-.01em}}
.hl{{display:inline-block;background:{RED};padding:6px 16px 2px;margin-top:14px;font-weight:900;font-size:62px;text-transform:uppercase;line-height:1.05}}
.num{{font-weight:900;font-size:190px;line-height:.9;color:{RED};letter-spacing:-.04em}}
.h2{{font-weight:900;font-size:68px;line-height:1;text-transform:uppercase;margin-top:20px}}
.p{{font-weight:500;font-size:36px;line-height:1.45;margin-top:28px;opacity:.92}}
.tag{{align-self:flex-start;display:inline-block;border:3px solid {RED};color:#fff;padding:8px 18px;font-weight:800;font-size:26px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:26px}}
.redbg{{background:{RED}}}
.blackbox{{display:inline-block;background:#111;padding:6px 16px 2px;font-weight:900;font-size:52px;text-transform:uppercase;margin-top:14px}}
.list{{margin-top:36px}}
.list div{{display:flex;gap:22px;align-items:flex-start;font-weight:700;font-size:34px;line-height:1.3;margin-bottom:22px}}
.list b{{flex:none;display:inline-flex;width:46px;height:46px;background:#fff;color:{RED};align-items:center;justify-content:center;font-weight:900;font-size:26px}}
.big{{font-weight:900;font-size:120px;line-height:.95;text-transform:uppercase}}
.center{{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 64px}}
.answer{{font-weight:800;font-size:30px;letter-spacing:.1em;text-transform:uppercase;opacity:.75;margin-top:40px}}
.chip{{display:inline-block;background:rgba(255,255,255,.12);border-radius:40px;padding:14px 28px;font-weight:700;font-size:30px;margin:10px 10px 0 0}}
.src{{position:absolute;left:64px;right:64px;bottom:130px;font-size:20px;opacity:.6;font-weight:500;z-index:5}}
"""


def esc(s):
    return html.escape(s).replace("\n", "<br>")


def photo(name):
    return img64(os.path.join(PHOTOS, name))


def header(label, page=None):
    p = f"<span>{page}</span>" if page else "<span></span>"
    return f'<div class="head"><div class="brand"><img src="{ICON}"><span>{esc(label)}</span></div>{p}</div>'


def footer(swipe=True):
    s = '<div class="swipe">DESLIZA <i>&rarr;</i></div>' if swipe else "<span></span>"
    return f'<div class="foot"><span>@goodvibesmusicst</span>{s}</div>'


def page(inner, w=1080, h=1350, extra_css=""):
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>:root{{--w:{w}px;--h:{h}px}}{CSS}{extra_css}</style></head>
<body><div class="slide">{inner}</div></body></html>"""


def shoot(doc, out, w=1080, h=1350):
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, dir="/tmp") as f:
        f.write(doc)
        tmp = f.name
    png = out if out.endswith(".png") else out[:-4] + ".tmp.png"
    subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                    "--force-device-scale-factor=1", f"--window-size={w},{h}", "--virtual-time-budget=3000",
                    f"--screenshot={png}", "file://" + tmp], check=True, capture_output=True)
    os.unlink(tmp)
    if not out.endswith(".png"):
        from PIL import Image
        Image.open(png).convert("RGB").save(out, "JPEG", quality=93)
        os.unlink(png)
    return out


# ---------- tipos de slide ----------

def cover(out, label, img, kicker, title, hl, page_no=None, swipe=True, pos="center", w=1080, h=1350, bottom=170):
    inner = f'<div class="bgimg" style="background-image:url({photo(img)});background-position:{pos}"></div><div class="shade"></div>'
    inner += header(label, page_no)
    inner += f'<div class="body" style="bottom:{bottom}px"><div class="kicker">{esc(kicker)}</div><div class="t">{esc(title)}</div>'
    if hl:
        inner += f'<div class="hl">{esc(hl)}</div>'
    inner += "</div>" + footer(swipe)
    return shoot(page(inner, w, h), out, w, h)


def numbered(out, label, page_no, num, title, text, img=None, swipe=True, src=None):
    inner = ""
    if img:
        inner += f'<div class="side" style="background-image:url({photo(img)})"></div>'
    inner += header(label, page_no)
    inner += f'<div class="body" style="top:330px"><div class="num">{esc(num)}</div><div class="h2">{esc(title)}</div><div class="p" style="max-width:860px">{esc(text)}</div></div>'
    if src:
        inner += f'<div class="src">{esc(src)}</div>'
    inner += footer(swipe)
    return shoot(page(inner), out)


def red_close(out, label, page_no, title, box, items):
    inner = '<div class="bgimg redbg"></div>' + header(label, page_no)
    lis = "".join(f"<div><b>{i+1}</b><span>{esc(t)}</span></div>" for i, t in enumerate(items))
    inner += f'<div class="body" style="top:300px"><div class="t" style="font-size:84px">{esc(title)}</div><div class="blackbox">{esc(box)}</div><div class="list">{lis}</div></div>'
    inner += footer(False)
    return shoot(page(inner), out)


def photo_slide(out, label, img, page_no=None, pos="center", caption=None, swipe=True):
    inner = f'<div class="bgimg" style="background-image:url({photo(img)});background-position:{pos}"></div>'
    inner += '<div class="shade" style="background:linear-gradient(180deg,rgba(11,10,16,.6) 0%,rgba(11,10,16,0) 18%,rgba(11,10,16,0) 75%,rgba(11,10,16,.85) 100%)"></div>'
    inner += header(label, page_no)
    if caption:
        inner += f'<div class="body" style="bottom:150px"><div class="kicker" style="font-weight:800;font-size:34px">{esc(caption)}</div></div>'
    inner += footer(swipe)
    return shoot(page(inner), out)


def overlay(out, html_inner, w=1080, h=1920):
    """PNG transparente para superponer en video."""
    doc = f"""<!doctype html><html><head><meta charset="utf-8"><style>:root{{--w:{w}px;--h:{h}px}}{CSS}
html,body,.slide{{background:transparent!important}}</style></head><body><div class="slide">{html_inner}</div></body></html>"""
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, dir="/tmp") as f:
        f.write(doc); tmp = f.name
    subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                    "--default-background-color=00000000", "--force-device-scale-factor=1", f"--window-size={w},{h}",
                    f"--screenshot={out}", "file://" + tmp], check=True, capture_output=True)
    os.unlink(tmp)
    return out

import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *

OUT = os.path.expanduser("~/ig/out/semana1")
os.makedirs(OUT, exist_ok=True)
o = lambda n: os.path.join(OUT, n)

# ---- Mié 16: 5 productores ----
L = "Cultura urbana"
cover(o("16-productores-1.jpg"), L, "BRZ06812GVM.jpg", "Los arquitectos del género",
      "5 productores\nque cambiaron", "el sonido urbano", "1/7", pos="center 30%")
prods = [
    ("01", "Luny Tunes", "Rep. Dominicana / Puerto Rico. Pusieron el reggaetón en el mapa mundial con \"Más Flow\" (2003) y produjeron \"Gasolina\" de Daddy Yankee.", "IMG_8724.jpg"),
    ("02", "Tainy", "Puerto Rico. Empezó adolescente junto a Luny Tunes y hoy está detrás de muchos éxitos de Bad Bunny. En 2023 lanzó su propio álbum, \"DATA\".", "IMG_8733.jpg"),
    ("03", "Sky Rompiendo", "Colombia. Construyó el sonido de J Balvin en discos como \"Vibras\" y \"Colores\": reggaetón limpio, colorido y global.", "IMG_8729.jpg"),
    ("04", "Ovy on the Drums", "Colombia. El productor de Karol G: \"Bichota\", \"Provenza\", \"TQG\". Demostró que el productor también puede ser marca.", "IMG_8832.jpg"),
    ("05", "Bizarrap", "Argentina. Convirtió sus \"BZRP Music Sessions\" en un fenómeno mundial. La sesión con Shakira (2023) rompió récords en YouTube.", "IMG_2299.jpg"),
]
for i, (n, name, txt, img) in enumerate(prods):
    numbered(o(f"16-productores-{i+2}.jpg"), L, f"{i+2}/7", n, name, txt, img)
red_close(o("16-productores-7.jpg"), L, "7/7", "¿A quién le\nfalta esta lista?", "Comenta abajo",
          ["Dinos tu productor favorito", "Guarda este post", "Compártelo con tu pana productor"])

# ---- Jue 17: trivia países ----
L = "Trivia GV"
cover(o("17-trivia-1.jpg"), L, "BRZ06885GVM.jpg", "¿Cuánto sabes de música latina?",
      "¿De qué país\nes este", "género?", "1/7", pos="center 35%")
gens = [("Dembow", "Ritmo rápido y pegajoso, nacido en los barrios a finales de los 90."),
        ("RKT", "Mezcla de reggaetón y cumbia villera, a puro baile."),
        ("Funk carioca", "Bajos pesados y samples de los bailes de las favelas."),
        ("Champeta", "Guitarras africanas y picós gigantes en la costa caribe."),
        ("Bomba del Chota", "Ritmo afro de los valles del norte. ¡Este es nuestro!")]
for i, (g, d) in enumerate(gens):
    inner = f'<div class="side" style="width:55%;opacity:.35;background-image:url({photo(["IMG_2841.jpg","IMG_2822.jpg","BRZ06868GVM.jpg","IMG_2835.jpg","BRZ06933GVM.jpg"][i])})"></div>' + header(L, f"{i+2}/7")
    inner += f'<div class="center"><div class="tag">Pista {i+1} de 5</div><div class="big">{esc(g)}</div><div class="p">{esc(d)}</div><div class="answer">¿De qué país es? &rarr; respuesta al final</div></div>' + footer(True)
    shoot(page(inner), o(f"17-trivia-{i+2}.jpg"))
inner = '<div class="bgimg redbg"></div>' + header(L, "7/7")
ans = [("Dembow", "Rep. Dominicana"), ("RKT", "Argentina"), ("Funk carioca", "Brasil"), ("Champeta", "Colombia"), ("Bomba del Chota", "Ecuador")]
rows = "".join(f'<div style="display:flex;justify-content:space-between;border-bottom:2px solid rgba(255,255,255,.35);padding:22px 0;font-size:40px;font-weight:800"><span>{a}</span><span style="font-weight:600">{b}</span></div>' for a, b in ans)
inner += f'<div class="body" style="top:280px"><div class="t" style="font-size:84px">Respuestas</div><div style="margin-top:30px">{rows}</div><div class="blackbox" style="margin-top:50px">¿Cuántas acertaste?</div><div class="p" style="font-weight:700">Cuéntanos en los comentarios.</div></div>' + footer(False)
shoot(page(inner), o("17-trivia-7.jpg"))
print("ok")

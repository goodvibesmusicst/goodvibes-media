import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *

OUT = os.path.expanduser("~/ig/out/semana1")
o = lambda n: os.path.join(OUT, n)

# ---- Dom 20: Recap Vol. 01 carrusel ----
from PIL import Image
Image.open("/mnt/project-files/instagram-estilo-kapital/posts-sueltos/04-recap-session-portada.png").convert("RGB").save(o("20-recap-1.jpg"), quality=93)
for i, (img, pos, cap) in enumerate([("BRZ06885GVM.jpg", "center", "La familia completa"),
                                     ("BRZ06678GVM.jpg", "center", "Guitarra en mano"),
                                     ("BRZ06748GVM.jpg", "center 30%", "Vibra de cabina"),
                                     ("BRZ06956GVM.jpg", "center 30%", "Mood del día")]):
    photo_slide(o(f"20-recap-{i+2}.jpg"), "Recap Session", img, f"{i+2}/5", pos, cap, swipe=i < 3)

# ---- Historias de muestra: lunes 14 ----
S = lambda n: o("historias-lun14-" + n)


def story(out, label, inner_body, bg=None, pos="center", red=False):
    inner = ""
    if bg:
        inner += f'<div class="bgimg" style="background-image:url({photo(bg)});background-position:{pos}"></div><div class="shade"></div>'
    if red:
        inner += '<div class="bgimg redbg"></div>'
    inner += header(label).replace('top:56px', 'top:120px')
    inner += inner_body
    return shoot(page(inner, 1080, 1920), out, 1080, 1920)


# 1:00 PM trivia pregunta
story(S("2-trivia.jpg"), "Trivia GV",
      '<div class="center"><div class="tag">Trivia del día</div><div class="t" style="font-size:92px">¿Quién lanzó “Gasolina” en 2004?</div>'
      '<div style="margin-top:50px"><span class="chip">A. Don Omar</span><span class="chip">B. Daddy Yankee</span><span class="chip">C. Tego Calderón</span><span class="chip">D. Wisin &amp; Yandel</span></div>'
      '<div class="answer" style="margin-top:60px">Respóndenos por DM &rarr; respuesta a las 6 PM</div></div>', bg="BRZ06933GVM.jpg")
# 4:00 PM estudio hoy
story(S("3-estudio-hoy.jpg"), "Estudio hoy",
      '<div class="body" style="bottom:300px"><div class="kicker">Lunes en Good Vibes</div><div class="hl" style="font-size:70px">Sesión en curso</div></div>',
      bg="BRZ06799GVM.jpg")
# 6:00 PM respuesta
story(S("4-trivia-respuesta.jpg"), "Trivia GV",
      '<div class="center"><div class="tag">Respuesta</div><div class="t" style="font-size:110px">Daddy Yankee</div><div class="hl" style="font-size:56px">“Gasolina”, 2004</div>'
      '<div class="p" style="font-weight:600">Dato extra: la produjeron Luny Tunes, y fue uno de los temas que llevaron el reggaetón al mundo entero.</div></div>', red=True)
# 8:30 PM aviso post nuevo
story(S("5-nuevo-post.jpg"), "Nuevo post",
      '<div class="center" style="align-items:flex-start"><div class="t" style="font-size:110px">Nuevo post</div><div class="blackbox" style="font-size:60px">Esto es Good Vibes</div>'
      '<div class="p" style="font-weight:700">Míralo en nuestro perfil y cuéntanos qué te parece.</div></div>', red=True)
print("ok")

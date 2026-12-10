import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *
OUT = os.path.expanduser("~/ig/out/semana1")
inner = '<div class="side" style="width:70%;opacity:.45;background-image:url(' + photo("IMG_8832.jpg") + ')"></div>'
inner += header("Pulso Urbano").replace('top:56px', 'top:120px')
inner += ('<div class="body" style="top:420px"><div class="tag">Ecuador 🇪🇨</div>'
          '<div class="t" style="font-size:100px">Perreo con<br>banda de pueblo</div>'
          '<div class="hl" style="font-size:58px">Jombriel + Jøtta</div>'
          '<div class="p" style="font-size:40px;max-width:900px">El esmeraldeño estrenó <b>“La Paella”</b> el 5 de diciembre. El video se grabó en Quito, con la Banda Show 24 de Mayo de Patate, zancos y chivas, justo para las fiestas.</div>'
          '<div class="p" style="font-size:40px;font-weight:800;margin-top:50px">¿Perreo + banda de pueblo? ¿Sí o no? Respóndenos 🔥</div></div>'
          '<div class="src" style="bottom:140px">Fuente: Metro Ecuador, 8 dic 2026</div>')
shoot(page(inner, 1080, 1920), os.path.join(OUT, "historias-lun14-1-pulso-urbano.jpg"), 1080, 1920)
print("ok")

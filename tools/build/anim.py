"""Historias animadas de cupos abiertos (9:16, ~8 s)."""
import os, sys, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *

OUT = os.path.expanduser("~/ig/out/historias")
TMP = "/tmp/anim"
os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)


def layer(name, body):
    return overlay(f"{TMP}/{name}.png", body)


def story_anim(out, bg_clip, bg_start, layers, dur=8.0):
    """layers: (png, t_in, x_from) -> slide+fade in from x_from px offset."""
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", str(bg_start), "-t", str(dur), "-i", bg_clip]
    for png, _, _ in layers:
        cmd += ["-loop", "1", "-t", str(dur), "-i", png]
    f = ("[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,"
         "eq=brightness=-0.04:saturation=1.2,"
         "drawbox=x=0:y=0:w=iw:h=ih:color=0x0B0A10@0.32:t=fill[b0]")
    prev = "b0"
    for i, (png, t, dx) in enumerate(layers):
        f += (f";[{i+1}:v]format=rgba,fade=t=in:st={t}:d=0.45:alpha=1[l{i}]"
              f";[{prev}][l{i}]overlay=x='if(lt(t,{t}),{dx},{dx}*max(0,1-(t-{t})/0.45)^3)':y=0[b{i+1}]")
        prev = f"b{i+1}"
    f += f";[{prev}]fade=t=out:st={dur-0.4}:d=0.4[o]"
    cmd += ["-filter_complex", f, "-map", "[o]", "-f", "lavfi", "-i", f"anullsrc=r=44100:cl=stereo"]
    # audio silenciosa como pista
    cmd = cmd[:cmd.index("-filter_complex")] + ["-f", "lavfi", "-t", str(dur), "-i", "anullsrc=r=44100:cl=stereo",
                                                "-filter_complex", f, "-map", "[o]", "-map", f"{len(layers)+1}:a",
                                                "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                                                "-c:a", "aac", "-shortest", "-movflags", "+faststart", out]
    subprocess.run(cmd, check=True)
    print(out)


HEAD = header("Reservas").replace("top:56px", "top:120px")

# A: Agenda abierta enero
a1 = layer("a1", HEAD + '<div class="body" style="top:560px"><div class="kicker" style="font-weight:700;font-size:40px">Las puertas están abiertas</div></div>')
a2 = layer("a2", '<div class="body" style="top:650px"><div class="t" style="font-size:150px">Agenda<br>abierta</div></div>')
a3 = layer("a3", '<div class="body" style="top:990px"><div class="hl" style="font-size:96px">Enero 2027</div></div>')
a4 = layer("a4", '<div class="body" style="top:1200px"><div class="p" style="font-size:44px;font-weight:700">Separa tu fecha antes de que se llene.</div></div>')
a5 = layer("a5", '<div class="body" style="bottom:240px"><div class="blackbox" style="font-size:48px;background:#fff;color:#0B0A10">Escríbenos SESIÓN por DM</div></div>')
story_anim(f"{OUT}/cupos-agenda-abierta-enero.mp4", os.path.expanduser("~/ig/clips/nuevo3.mov"), 0,
           [(a1, 0.3, 0), (a2, 0.8, -300), (a3, 1.6, 300), (a4, 2.6, 0), (a5, 3.6, 0)], dur=8)

# B: cupos limitados esta semana
b1 = layer("b1", HEAD + f'<div class="body" style="top:600px"><div style="display:flex;align-items:center;gap:24px;font-weight:800;font-size:40px;letter-spacing:.1em"><span style="width:34px;height:34px;border-radius:50%;background:{RED};box-shadow:0 0 30px {RED}"></span>EN VIVO EN EL ESTUDIO</div></div>')
b2 = layer("b2", '<div class="body" style="top:700px"><div class="t" style="font-size:140px">Cupos<br>limitados</div></div>')
b3 = layer("b3", '<div class="body" style="top:1030px"><div class="hl" style="font-size:84px">esta semana</div></div>')
b4 = layer("b4", '<div class="body" style="top:1230px"><div class="p" style="font-size:44px;font-weight:700">Grabación · Producción · Mezcla y máster</div></div>')
b5 = layer("b5", '<div class="body" style="bottom:240px"><div class="blackbox" style="font-size:48px;background:#fff;color:#0B0A10">Escríbenos SESIÓN por DM</div></div>')
story_anim(f"{OUT}/cupos-limitados-semana.mp4", os.path.expanduser("~/ig/clips/nuevo4.mov"), 1,
           [(b1, 0.3, 0), (b2, 0.8, 300), (b3, 1.7, -300), (b4, 2.7, 0), (b5, 3.7, 0)], dur=8)

# C: ¿Quieres sonar así?
c1 = layer("c1", HEAD + '<div class="body" style="top:640px"><div class="t" style="font-size:150px">¿Quieres<br>sonar así?</div></div>')
c2 = layer("c2", '<div class="body" style="top:1140px"><div class="hl" style="font-size:80px">Tu turno es ahora</div></div>')
c3 = layer("c3", '<div class="body" style="top:1310px"><div class="p" style="font-size:44px;font-weight:700">Mándanos tu demo y te decimos qué le falta para sonar pro. Gratis.</div></div>')
c4 = layer("c4", '<div class="body" style="bottom:240px"><div class="blackbox" style="font-size:48px;background:#fff;color:#0B0A10">Escríbenos DEMO por DM</div></div>')
story_anim(f"{OUT}/cupos-quieres-sonar-asi.mp4", os.path.expanduser("~/ig/clips/nuevo6.mov"), 0.5,
           [(c1, 0.4, -300), (c2, 1.4, 300), (c3, 2.4, 0), (c4, 3.4, 0)], dur=8)

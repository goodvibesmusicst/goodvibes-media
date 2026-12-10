import os, sys, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from render import *

SRC = "/mnt/project-files/"
OUT = os.path.expanduser("~/ig/out/semana1")
TMP = "/tmp/reel"
os.makedirs(TMP, exist_ok=True)


def text_ov(name, kicker, title, label="Good Vibes Studio"):
    inner = f'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,0) 18%,rgba(0,0,0,0) 62%,rgba(0,0,0,.75) 100%)"></div>'
    inner += header(label)
    inner += f'<div class="body" style="bottom:260px"><div class="kicker" style="font-weight:700">{esc(kicker)}</div><div class="hl" style="font-size:70px">{esc(title)}</div></div>'
    return overlay(f"{TMP}/{name}.png", inner)


def end_card(name, line1, line2):
    big = img64(os.path.join(BUILD, "assets/icon-white.png"))
    inner = f'<div style="position:absolute;inset:0;background:{BG}"></div><div class="center" style="align-items:center;text-align:center">'
    inner += f'<img src="{big}" style="width:220px;margin-bottom:60px"><div class="t" style="font-size:86px">{esc(line1)}</div><div class="hl" style="font-size:60px">{esc(line2)}</div>'
    inner += '<div class="kicker" style="margin-top:60px;font-weight:700">@goodvibesmusicst</div></div>'
    return shoot(page(inner, 1080, 1920), f"{TMP}/{name}.png", 1080, 1920)


def build(reel, clips, end, out):
    parts = []
    for i, (f, start, dur, kicker, title) in enumerate(clips):
        ov = text_ov(f"{reel}-{i}", kicker, title)
        p = f"{TMP}/{reel}-{i}.mp4"
        vf = ("[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30,"
              "eq=contrast=1.06:saturation=1.1[v];[v][1:v]overlay=0:0,fade=t=in:st=0:d=0.15[o]")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", str(dur), "-i", SRC + f, "-i", ov,
                        "-filter_complex", vf, "-map", "[o]", "-an", "-c:v", "libx264", "-preset", "fast",
                        "-crf", "20", "-pix_fmt", "yuv420p", p], check=True)
        parts.append(p)
    ec = end_card(f"{reel}-end", *end)
    p = f"{TMP}/{reel}-end.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-t", "2.5", "-i", ec, "-vf", "fps=30,fade=t=in:st=0:d=0.3",
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", p], check=True)
    parts.append(p)
    lst = f"{TMP}/{reel}.txt"
    open(lst, "w").write("".join(f"file '{x}'\n" for x in parts))
    total = sum(c[2] for c in clips) + 2.5
    # pista silenciosa (reemplazar por beat del estudio)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst,
                    "-f", "lavfi", "-t", str(total), "-i", "anullsrc=r=44100:cl=stereo",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-shortest", "-movflags", "+faststart", out], check=True)
    print(out)


if __name__ == "__main__":
    build("dia", [
        ("IMG_2397.MOV", 20, 2.4, "9:00 AM", "Se prende el estudio"),
        ("IMG_2559.MOV", 5, 2.2, "Primero", "La idea"),
        ("IMG_2551.MOV", 4, 2.2, "Después", "El beat toma forma"),
        ("IMG_3886.MOV", 3, 2.4, "Luego", "Voces en cabina"),
        ("IMG_2560.MOV", 6, 2.2, "Escuchamos", "Cada detalle"),
        ("IMG_3903.MOV", 6, 2.2, "Ajustamos", "La mezcla"),
        ("IMG_3882.MOV", 3, 2.2, "Y al final", "Suena a ti"),
    ], ("Un día en", "Good Vibes"), f"{OUT}/15-reel-un-dia-en-gv.mp4")
    build("consola", [
        ("fa610955e1db4cc8944ff61678ec2167.mov", 0.5, 2.4, "Detrás de la consola", "Esto no se ve"),
        ("IMG_2555.MOV", 3, 2.2, "Horas de", "Pantalla"),
        ("IMG_2564.MOV", 4, 2.2, "Ideas que", "Van y vienen"),
        ("IMG_3904.MOV", 5, 2.2, "Pruebas", "Y más pruebas"),
        ("IMG_4057.MOV", 5, 2.2, "Hasta que", "Algo hace clic"),
        ("IMG_2398.MOV", 10, 2.4, "Y entonces", "Nace un tema"),
    ], ("Detrás de", "la consola"), f"{OUT}/19-reel-detras-de-la-consola.mp4")

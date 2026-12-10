#!/usr/bin/env python3
"""Publica en Instagram @goodvibesmusicst via Instagram API (Instagram Login).

Uso: publish.py TIPO CAPTION_FILE ARCHIVO [ARCHIVO ...]
TIPO: image | carousel | reel | story_image | story_video
ARCHIVO: ruta dentro del repo goodvibes-media (ej. media/foo.jpg), ya subida a main.
Agrega --dry-run para crear contenedores sin publicar.
"""
import json, os, sys, time, urllib.parse, urllib.request

IG_USER = "17841410297518603"
API = "https://graph.instagram.com/v23.0"
RAW = "https://raw.githubusercontent.com/goodvibesmusicst/goodvibes-media/main/"
TOKEN = open(os.path.expanduser("~/.ig/token")).read().strip()


def call(method, path, **params):
    params["access_token"] = TOKEN
    data = urllib.parse.urlencode(params).encode()
    if method == "GET":
        req = urllib.request.Request(f"{API}/{path}?{data.decode()}")
    else:
        req = urllib.request.Request(f"{API}/{path}", data=data, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"Error API: {e.read().decode()}")


def wait(cid):
    for _ in range(60):
        s = call("GET", cid, fields="status_code,status")
        if s.get("status_code") == "FINISHED":
            return
        if s.get("status_code") in ("ERROR", "EXPIRED"):
            sys.exit(f"Contenedor {cid} fallo: {s}")
        time.sleep(10)
    sys.exit(f"Contenedor {cid} no termino a tiempo")


def media_params(path, **extra):
    url = RAW + urllib.parse.quote(path)
    if path.lower().endswith((".mp4", ".mov")):
        return {"video_url": url, **extra}
    return {"image_url": url, **extra}


def main():
    args = [a for a in sys.argv[1:] if a != "--dry-run"]
    dry = "--dry-run" in sys.argv
    kind, cap_file, files = args[0], args[1], args[2:]
    caption = open(cap_file).read().strip() if cap_file != "-" else ""
    if kind == "image":
        cid = call("POST", f"{IG_USER}/media", caption=caption, **media_params(files[0]))["id"]
    elif kind == "reel":
        cid = call("POST", f"{IG_USER}/media", caption=caption, media_type="REELS",
                   share_to_feed="true", **media_params(files[0]))["id"]
    elif kind in ("story_image", "story_video"):
        cid = call("POST", f"{IG_USER}/media", media_type="STORIES", **media_params(files[0]))["id"]
    elif kind == "carousel":
        kids = []
        for f in files:
            extra = {"media_type": "VIDEO"} if f.lower().endswith((".mp4", ".mov")) else {}
            k = call("POST", f"{IG_USER}/media", is_carousel_item="true", **media_params(f, **extra))["id"]
            wait(k)
            kids.append(k)
        cid = call("POST", f"{IG_USER}/media", media_type="CAROUSEL", caption=caption,
                   children=",".join(kids))["id"]
    else:
        sys.exit("tipo desconocido")
    wait(cid)
    if dry:
        print(json.dumps({"container": cid, "published": False}))
        return
    mid = call("POST", f"{IG_USER}/media_publish", creation_id=cid)["id"]
    link = call("GET", mid, fields="permalink").get("permalink")
    print(json.dumps({"media_id": mid, "permalink": link}))


if __name__ == "__main__":
    main()

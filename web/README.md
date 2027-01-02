# Web de Good Vibes Music

Sitio estático (HTML, CSS y JS). Animaciones con GSAP + ScrollTrigger + SplitText y scroll suave con Lenis, incluidos en `js/`. Letra Montserrat (provisional hasta tener Isidora Sans) y logos del manual de marca.

Ver en local: `python3 -m http.server` dentro de esta carpeta.

## Lo que se edita al inicio de `js/main.js`
- `WA_LINK`: enlace de WhatsApp para cotizar.
- `WA_NUM`: número de WhatsApp (593...). Si se llena, los mensajes llegan ya escritos.
- `BOOKING_URL`: página de reservas de Google Calendar. Si se llena, aparece "Reservar en Google Calendar".
- `FAMILIA`, `SERVICIOS`, `PASOS`, `GUIAS`, `HORAS`.

## Publicar en Cloudflare Pages
Crear proyecto en Cloudflare Pages conectado a este repositorio, rama `main`, sin comando de build y con directorio de salida `web`. Luego agregar el dominio propio en Custom domains.

## Dominio

goodvibesmusicst.com (comprado en Porkbun). En Cloudflare: Pages → proyecto → Custom domains → agregar `goodvibesmusicst.com` y `www.goodvibesmusicst.com`. Cloudflare indica dos nameservers; en Porkbun → Domain Management → Authoritative Nameservers se reemplazan por esos dos.

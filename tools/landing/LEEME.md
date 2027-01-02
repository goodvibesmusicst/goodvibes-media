# Landing de ebooks

- `docs/` es la página. Cada ebook tiene su dirección: `/voz/`, `/plantilla/`, `/808/`...
- `ebooks.mjs` tiene los títulos y textos. Después de cambiarlos: `node tools/landing/build.mjs`.
- `Codigo.gs` corre en la cuenta de Google del estudio: guarda los contactos en una hoja privada y manda el ebook.
- `docs/assets/config.js` lleva la dirección `/exec` de esa aplicación.
- `node tools/landing/probar.mjs` prueba `Codigo.gs` con un Google simulado.

Este repositorio es público: aquí nunca van contactos, ni los PDF.

## Activar

1. En script.google.com, con la cuenta de Google del estudio: Nuevo proyecto, pegar `Codigo.gs`, guardar.
2. Elegir la función `configurar` y Ejecutar. El registro muestra el enlace de la hoja y el de la carpeta.
3. Subir los 19 archivos sueltos (no el ZIP que los contiene) a esa carpeta y ejecutar `revisar`.
4. Implementar > Nueva implementación > Aplicación web. Ejecutar como: yo. Acceso: cualquier persona.
5. Poner la dirección que termina en `/exec` en `docs/assets/config.js`.
6. En GitHub: Settings > Pages > Deploy from a branch > `main`, carpeta `/docs`.

Si se cambia `Codigo.gs` después: Gestionar implementaciones > editar > Nueva versión. Así la dirección no cambia.

Una cuenta gratuita de Gmail manda 100 correos al día. Pasado ese límite, la página entrega el ebook con el botón de descarga y el contacto se guarda igual.

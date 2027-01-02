(function () {
  const $ = (id) => document.getElementById(id);
  const form = $("form"), error = $("error"), boton = form.querySelector("button");
  const textoBoton = boton.textContent;

  function falla(msg, campo) {
    error.textContent = msg;
    error.hidden = false;
    if (campo) { campo.setAttribute("aria-invalid", "true"); campo.focus(); }
  }
  function telefono() {
    const bruto = $("telefono").value.trim();
    let n = bruto.replace(/\D/g, "");
    if (bruto.startsWith("+")) return "+" + n;
    if (bruto.startsWith("00")) return "+" + n.slice(2);
    const pais = $("pais").value;
    if (pais === "") return "+" + n;
    if (pais !== "39") n = n.replace(/^0+/, "");
    // Si ya escribio el codigo de pais, no se repite.
    if (pais.length > 1 && n.startsWith(pais) && n.length >= pais.length + 8) return "+" + n;
    return "+" + pais + n;
  }

  const codigo = () => { $("codigo").textContent = $("pais").value ? "+" + $("pais").value : "Otro"; };
  $("pais").addEventListener("change", codigo);
  codigo();
  form.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (boton.disabled) return;
    error.hidden = true;
    const nombre = $("nombre").value.trim(), correo = $("correo").value.trim(), tel = telefono();
    if (!nombre) return falla("Escribe tu nombre.", $("nombre"));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) return falla("Revisa tu correo. Ahí te mandamos el material.", $("correo"));
    if (!/^\+\d{9,15}$/.test(tel)) return falla("Revisa tu número de WhatsApp. Parece que le faltan o le sobran dígitos.", $("telefono"));
    if (!window.GV_API) return falla("Todavía estamos activando esta página. Escríbenos por Instagram y te lo mandamos.");

    boton.disabled = true;
    boton.textContent = "Enviando…";
    try {
      // Sin cabecera propia: asi el navegador no pide permiso previo, que Google no responde.
      const r = await fetch(window.GV_API, {
        method: "POST",
        body: JSON.stringify({ ebook: document.body.dataset.ebook, nombre, correo, telefono: tel, promos: $("promos").checked, web: $("web").value })
      });
      const d = await r.json();
      if (!d.ok) return falla(d.error || "No pudimos enviarlo. Inténtalo de nuevo.");
      listo(d, correo);
    } catch (e) {
      falla("No pudimos enviarlo. Revisa tu internet e inténtalo de nuevo.");
    } finally {
      boton.disabled = false;
      boton.textContent = textoBoton;
    }
  });

  function listo(d, correo) {
    $("listo-texto").textContent = d.enviado
      ? "Va en camino a " + correo + ". Si no llega en unos minutos, revisa Spam o usa este botón."
      : "Toca el botón para descargar.";
    const caja = $("descargas");
    caja.replaceChildren();
    for (const a of d.archivos || []) {
      if (!/^https:\/\//.test(a.url)) continue;
      const b = document.createElement("a");
      b.className = "boton";
      b.href = a.url;
      b.textContent = "Descargar";
      caja.append(b);
    }
    if (/^https:\/\/chat\.whatsapp\.com\//.test(d.grupo || "")) { $("grupo").href = d.grupo; $("grupo").hidden = false; }
    $("pedir").hidden = true;
    $("listo").hidden = false;
    $("listo").focus();
    scrollTo(0, 0);
  }
})();

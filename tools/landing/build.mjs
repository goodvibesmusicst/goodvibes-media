// Genera docs/ (GitHub Pages): node tools/landing/build.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { ebooks } from "./ebooks.mjs";
const aqui = path.dirname(fileURLToPath(import.meta.url)), out = path.join(aqui, "../../docs");
const BASE = "https://goodvibesmusicst.github.io/goodvibes-media";
const w = (f, s) => { f = path.join(out, f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const head = (titulo, desc, raiz, img) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titulo} · Good Vibes Music</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${desc}">
${img ? `<meta property="og:image" content="${BASE}/assets/portadas/${img}.jpg">\n` : ""}<meta name="theme-color" content="#0B0A10">
<link rel="icon" href="${raiz}assets/icono.svg">
<link rel="stylesheet" href="${raiz}assets/estilo.css">
</head>`;
const pie = (raiz) => `<footer class="pie"><img src="${raiz}assets/logo.svg" alt="Good Vibes Music" width="150"><p><a href="https://www.instagram.com/goodvibesmusicst/">@goodvibesmusicst</a> · <a href="${raiz}privacidad/">Privacidad</a></p></footer>`;
const paises = [["593","Ecuador"],["57","Colombia"],["51","Perú"],["58","Venezuela"],["52","México"],["54","Argentina"],["56","Chile"],["591","Bolivia"],["595","Paraguay"],["598","Uruguay"],["507","Panamá"],["506","Costa Rica"],["502","Guatemala"],["503","El Salvador"],["504","Honduras"],["505","Nicaragua"],["53","Cuba"],["1","EE. UU., Canadá, Puerto Rico, R. Dominicana"],["34","España"],["39","Italia"]];
const art = { guía: ["la", "Quiero mi guía"], plantilla: ["la", "Quiero mi plantilla"], hoja: ["la", "Quiero mi hoja"], reto: ["el", "Quiero mi reto"] };

for (const e of ebooks) {
  const [el, boton] = art[e.tipo], o = el === "la" ? "a" : "o";
  w(`${e.id}/index.html`, `${head(`${e.t1} ${e.t2}`, `${e.tipo[0].toUpperCase() + e.tipo.slice(1)} gratis para ${e.para}. Déjanos tu correo y te ${el} mandamos.`, "../", e.id)}
<body data-ebook="${e.id}">
<main class="regalo">
<div class="portada"><img src="../assets/portadas/${e.id}.jpg" alt="Portada de ${e.t1} ${e.t2}" width="900" height="1126"></div>
<div class="lado">
<section id="pedir">
<h1>${e.t1} <em>${e.t2}</em></h1>
<p class="sub">Déjanos tus datos y te ${el} mandamos gratis al correo.</p>
<form id="form" novalidate>
<label for="nombre">Nombre o nombre artístico</label>
<input id="nombre" name="nombre" autocomplete="name" maxlength="80" required>
<label for="correo">Correo</label>
<input id="correo" name="correo" type="email" inputmode="email" autocomplete="email" maxlength="120" required>
<label for="telefono">WhatsApp</label>
<div class="tel"><div class="pais"><span id="codigo" aria-hidden="true">+593</span><select id="pais" name="pais" aria-label="Código de país">${paises.map(([c, n]) => `<option value="${c}">${n} +${c}</option>`).join("")}<option value="">Otro país</option></select></div>
<input id="telefono" name="telefono" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="24" required></div>
<div class="trampa" aria-hidden="true"><label for="web">Web</label><input id="web" name="web" tabindex="-1" autocomplete="off"></div>
<label class="check"><input type="checkbox" id="promos" name="promos"><span>Sí, mándenme tips y promociones del estudio por correo y WhatsApp. Me salgo cuando quiera.</span></label>
<p id="error" class="error" role="alert" hidden></p>
<button type="submit">${boton}</button>
<p class="legal">Al enviar confirmas que tienes 15 años o más y que leíste cómo <a href="../privacidad/">cuidamos tus datos</a>.</p>
</form>
</section>
<section id="listo" tabindex="-1" hidden>
<h1>Ya es <em>tuy${o}</em></h1>
<p class="sub" id="listo-texto"></p>
<div id="descargas"></div>
<a id="grupo" class="boton claro" hidden>Entrar al grupo de WhatsApp</a>
<p class="legal">¿Quieres grabar o producir con nosotros? <a href="https://ig.me/m/goodvibesmusicst">Escríbenos SESIÓN por Instagram</a>.</p>
</section>
<section class="dentro"><h2>Qué trae</h2><ul>${e.puntos.map(p => `<li>${p}</li>`).join("")}</ul></section>
</div>
</main>
${pie("../")}
<script src="../assets/config.js"></script>
<script src="../assets/landing.js"></script>
</body>
</html>
`);
}
const lista = (para) => ebooks.filter(e => e.para === para && e.enPortada).map(e => `<li><a href="../${e.id}/"><img src="../assets/portadas/${e.id}.jpg" alt="${e.t1} ${e.t2}" width="900" height="1126" loading="lazy"></a></li>`).join("\n");
// La raiz de docs/ queda para la web del estudio.
w("guias/index.html", `${head("Guías gratis para hacer música", "Guías y plantillas gratis para cantantes y productores.", "../", "voz")}
<body>
<main class="lista">
<h1>Guías gratis <em>para tu música</em></h1>
<p class="sub">Elige la tuya y te la mandamos al correo.</p>
<h2>Para cantantes</h2><ul>${lista("cantantes")}</ul>
<h2>Para productores</h2><ul>${lista("productores")}</ul>
</main>
${pie("../")}
</body>
</html>
`);
w("privacidad/index.html", `${head("Cómo cuidamos tus datos", "Aviso de privacidad de Good Vibes Music.", "../")}
<body>
<main class="texto">
<h1>Cómo cuidamos <em>tus datos</em></h1>
<h2>Quién los guarda</h2><p>Good Vibes Music, estudio de grabación y sello en Ecuador. Para cualquier tema de tus datos, escríbenos por mensaje directo a <a href="https://ig.me/m/goodvibesmusicst">@goodvibesmusicst</a>.</p>
<h2>Qué guardamos</h2><p>Tu nombre, tu correo, tu número de WhatsApp, qué material pediste, la fecha y si aceptaste recibir promociones.</p>
<h2>Para qué</h2><p>Para mandarte el material que pediste. Si marcaste la casilla, también para enviarte tips y promociones del estudio por correo y WhatsApp. Sin esa casilla marcada, no te mandamos promociones.</p>
<h2>Con qué permiso</h2><p>Con el tuyo, el que nos das al enviar el formulario. Lo puedes retirar cuando quieras, sin explicar por qué.</p>
<h2>Dónde están</h2><p>En una hoja privada de Google, que puede guardarse en servidores fuera de Ecuador. No vendemos tus datos ni se los pasamos a otras empresas para su publicidad. No los usamos para tomar decisiones automáticas sobre ti.</p>
<h2>Cuánto tiempo</h2><p>Hasta que nos pidas borrarlos.</p>
<h2>Tus derechos</h2><p>Puedes pedirnos ver, corregir, borrar o llevarte tus datos, y oponerte a que los usemos. Para dejar de recibir promociones, usa el enlace que va al final de nuestros correos o escríbenos. Si crees que no cumplimos, puedes reclamar ante la Superintendencia de Protección de Datos Personales del Ecuador.</p>
<h2>Edad</h2><p>Este formulario es para personas de 15 años o más.</p>
<p class="legal">Actualizado el 2 de enero de 2027.</p>
</main>
${pie("../")}
</body>
</html>
`);
w(".nojekyll", "");
console.log(ebooks.length, "paginas");

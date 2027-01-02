{
// ===== Configuración =====
// Enlace de WhatsApp del estudio para cotizar
const WA_LINK = 'https://wa.link/rlee1p';
// Número de WhatsApp con código de país, sin + ni espacios (ej. 593994047135).
// Si se llena, los mensajes llegan ya escritos; si no, se copian y se abre WA_LINK.
const WA_NUM = '593994047135';
// Página de reservas de Google Calendar (Agenda > Página de reservas). Si se llena, aparece el botón.
const BOOKING_URL = '';
// Fotos de la franja Familia GV
const FAMILIA = ['img/n/voz1-t.jpg', 'img/fam/08.jpg', 'img/n/prod1-t.jpg', 'img/fam/06.jpg', 'img/n/artista1-t.jpg', 'img/fam/04.jpg', 'img/n/dueto-t.jpg', 'img/fam/10.jpg', 'img/n/alien-t.jpg', 'img/fam/07.jpg', 'img/n/rojo-t.jpg',
  'img/n/voz2-t.jpg', 'img/fam/16.jpg', 'img/n/prod2-t.jpg', 'img/fam/15.jpg', 'img/n/sesion2-t.jpg', 'img/fam/01.jpg', 'img/n/prod3-t.jpg', 'img/fam/22.jpg', 'img/n/daw-t.jpg', 'img/fam/12.jpg', 'img/n/retrato-t.jpg'];
// Guías gratis (en la web de guías)
const GUIAS_URL = 'https://goodvibesmusicst.github.io/goodvibes-media/';
const GUIAS = {
  c: [['voz', 'Tu voz, grabada como se merece'], ['coro', 'El coro que se pega'], ['maqueta', 'Tu maqueta desde el celular'], ['adlibs', 'El mapa de tus voces'], ['lanzamiento', '30 días para tu lanzamiento'], ['errores', 'Que te rinda el estudio'], ['sonido', 'Encuentra tu sonido'], ['artista', 'Preséntate como artista']],
  p: [['mezcla', 'Voces claras en la mezcla'], ['plantilla', 'Plantilla GV para voces'], ['precio', 'Ponle precio a tu beat'], ['808', '808 y kick sin pelea'], ['stems', 'Stems que no regresan'], ['estudio', 'Tu home studio por etapas'], ['cabina', 'Dirige en la cabina'], ['reto', 'Termina tu beat en 7 días']]
};
// Reels de Instagram para la sección "Lo más visto": pega el código del link (instagram.com/reel/CODIGO/).
const REELS = [];
// Horas que se ofrecen de lunes a viernes
const HORAS = ['9:30', '10:30', '11:30', '12:30', '14:00', '15:00', '16:00', '17:00'];
// Precios por servicio (en dólares, lo que recibe el estudio).
// El pago en línea suma la comisión de Payphone: 5% + IVA 15% sobre ese 5% = 5.75%.
const COMISION = 0.0575;
// Links de cobro de Payphone (reutilizables), uno por monto NETO. El link debe cobrar el monto "con comisión":
// 25 -> 26.53 · 30 -> 31.84 · 50 -> 53.06 · 60 -> 63.67 · 75 -> 79.58 · 100 -> 106.11 · 150 -> 159.16
// Si un link está vacío, ese botón de pago no aparece.
const PAGO_LINKS = {
  25: 'https://ppls.me/bgWon8In8OAeKUpNalWXRQ',
  30: 'https://ppls.me/mP0qpgWzEG03ilcms239Q',
  50: 'https://ppls.me/gbGKoHnOo0b3BBbvRRA0QA',
  60: 'https://ppls.me/whbZPvlqt08gp0KhII5zJQ',
  75: 'https://ppls.me/fpnTEzaXf0PPfHgLkhH1w',
  100: 'https://ppls.me/H60B6XwJ2SDD2fNdQqd5Zg',
  150: 'https://ppls.me/LfSLNrW7suNxhaHcOYBA'
};
// cal: página de reservas de Google Calendar para ese paquete (si está vacío se usa BOOKING_URL).
// partes: false = solo pago completo; si no, el cliente elige completo o 2 pagos del 50%.
// sesion: true pide día y hora; false (mezcla, máster, beats) solo pide tus datos.
// Sin paquetes = precio a cotizar por WhatsApp.
const SERVICIOS_AGENDA = [
  {t: 'Grabación de voz', sesion: true, paq: [
    {id: '1h', txt: '1 hora', horas: 1, precio: 25, partes: false, cal: 'https://calendar.app.google/dTTePvRbswJYeqtH9'},
    {id: '3h', txt: '3 horas', horas: 3, precio: 60, cal: 'https://calendar.app.google/rGTb7EToRRSTbw378'}]},
  {t: 'Mezcla y máster', sesion: false, paq: [
    {id: 'mez', txt: 'Solo mezcla', precio: 100},
    {id: 'mas', txt: 'Solo máster', precio: 100},
    {id: 'mm', txt: 'Mezcla + máster', precio: 150}]},
  {t: 'Beat inédito', sesion: false, paq: [
    {id: 'beat', txt: '100% digital', precio: 150}]},
  {t: 'Instrumentos en vivo', sesion: false},
  {t: 'Distribución', sesion: false},
  {t: 'Sesión completa', sesion: true},
  {t: 'Contenido o video', sesion: true}
];
const CIERRE = 18; // hora de cierre (18:00)

const SERVICIOS = [
  {id: 'grabacion', bg: 'img/n/voz1.jpg', by: '38%', img: 'img/n/voz2.jpg', t: 'Grabación', d: 'Cabina tratada y un productor que te dirige para sacar tu mejor toma.', tags: 'Dirección vocal · Afinación · Edición'},
  {id: 'produccion', bg: 'img/n/nave-fondo.jpg', by: '45%', img: 'img/n/produciendo.jpg', t: 'Producción', d: 'Beats desde cero o producción sobre tu idea, en el género que quieras.', tags: 'Beats originales · Arreglos · Urbano y pop'},
  {id: 'mezcla', bg: 'img/n/daw.jpg', by: '40%', img: 'img/n/daw.jpg', t: 'Mezcla y master', d: 'El volumen, la claridad y el golpe que piden Spotify, radio y redes.', tags: 'Mezcla · Master · Revisiones'},
  {id: 'lanzamiento', bg: 'img/consola.jpg', by: '44%', img: 'img/n/lanzamiento.jpg', t: 'Lanzamiento y distribución', d: 'Distribuimos tu canción a todas las plataformas digitales, con todo lo que necesita para salir. Cotiza por WhatsApp.', tags: 'Distribución digital · Portada · Plan de estreno'},
  {id: 'video', bg: 'img/estudio.jpg', by: '42%', img: 'img/n/contenido.jpg', t: 'Contenido', d: 'Videos de sesión y piezas para redes grabadas en el estudio.', tags: 'Videos de sesión · Reels · Detrás de cámaras'}
];
const PASOS = [
  ['Nos mandas tu demo', 'Una nota de voz, una maqueta o solo la letra. Lo escuchamos y te decimos qué necesita.', 'img/n/prod3.jpg'],
  ['Sesión en La Nave', 'Grabamos y producimos juntos, con dirección y buena vibra.', 'img/n/dueto.jpg'],
  ['Mezcla y master', 'Le damos el sonido final para que compita con lo que suena en plataformas.', 'img/n/consola-top.jpg'],
  ['Estreno', 'Portada, distribución y plan de lanzamiento para que tu tema llegue a más gente.', 'img/n/sesion2.jpg']
];
const TICK = ['Grabación', 'Producción', 'Beats', 'Mezcla', 'Master', 'Distribución', 'Lanzamientos', 'Familia GV'];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// ===== Contenido =====
$('#yr').textContent = new Date().getFullYear();
$('#tick').innerHTML = [...TICK, ...TICK, ...TICK, ...TICK].map(w => `<span>${w}</span>`).join('');
const art = a => `<figure class="art"><div class="ph"><img src="${a}" alt="" loading="lazy"></div></figure>`;
const half = Math.ceil(FAMILIA.length / 2);
const r1 = FAMILIA.slice(0, half), r2 = FAMILIA.slice(half);
$('#row1').innerHTML = [...r1, ...r1].map(art).join('');
$('#row2').innerHTML = [...r2, ...r2].map(art).join('');
$('#svcL').innerHTML = SERVICIOS.map(s => `<li><a class="svc-i" href="#propuesta" data-pick="${s.id}" data-img="${s.img}" style="--img:url(/${s.bg || s.img});--by:${s.by || '40%'}"><img class="thumb" src="${s.img}" alt="" loading="lazy"><h3>${s.t}</h3><p>${s.d}<span class="tags">${s.tags}</span></p><span class="go">→</span></a></li>`).join('');
$('#procT').insertAdjacentHTML('beforeend', PASOS.map((p, i) => `<article class="pc"><img src="${p[2]}" alt="" loading="lazy"><span class="n">${i + 1}</span><h3>${p[0]}</h3><p>${p[1]}</p></article>`).join(''));

// ===== Guías =====
const gRow = $('#gRow');
const showG = k => {
  gRow.innerHTML = GUIAS[k].map(g => `<a class="g-card" href="${GUIAS_URL}${g[0]}/" target="_blank" rel="noopener"><img src="img/guias/${g[0]}.jpg" alt="${esc(g[1])}" loading="lazy"><i>→</i></a>`).join('');
  document.querySelectorAll('.g-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === k));
};
document.querySelectorAll('.g-tabs button').forEach(b => b.addEventListener('click', () => showG(b.dataset.g)));
showG('c');

// ===== WhatsApp =====
const waHref = text => WA_NUM ? `https://wa.me/${WA_NUM}?text=${encodeURIComponent(text)}` : WA_LINK;
if (WA_NUM) document.querySelectorAll('a.wa-l').forEach(a => a.href = `https://wa.me/${WA_NUM}`);
// Abre WhatsApp con el mensaje; sin número, primero lo copia para pegarlo
const sendWA = text => {
  const go = () => { const a = document.createElement('a'); a.href = waHref(text); a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); };
  if (WA_NUM || !navigator.clipboard) return go();
  navigator.clipboard.writeText(text).then(go, go);
};

// ===== Reels de Instagram =====
if (REELS.length) {
  $('#reels').hidden = false;
  $('#reelsRow').innerHTML = REELS.map(c => `<div class="reel"><blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/reel/${esc(c)}/" data-instgrm-version="14"><a href="https://www.instagram.com/reel/${esc(c)}/" target="_blank" rel="noopener">Ver este video en Instagram</a></blockquote></div>`).join('');
  const loadIG = () => { if (window.instgrm) return window.instgrm.Embeds.process(); const sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.instagram.com/embed.js'; document.body.appendChild(sc); };
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); loadIG(); } }, {rootMargin: '600px'}); io.observe($('#reels')); } else loadIG();
}

// ===== Agenda =====
const B = {serv: '', day: null, hora: '', paq: null, modo: '1'};
const bServ = SERVICIOS_AGENDA.map(x => x.t);
$('#b-serv').innerHTML = bServ.map(x => `<button type="button" class="chip" aria-pressed="false" data-v="${esc(x)}">${esc(x)}</button>`).join('');
const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const days = [];
for (let d = new Date(), i = 0; days.length < 12 && i < 30; i++) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1);
  if (x.getDay() > 0 && x.getDay() < 6) days.push(x);
}
$('#b-days').innerHTML = days.map((x, i) => `<button type="button" class="day" aria-pressed="false" data-i="${i}" aria-label="${DIAS[x.getDay()]} ${x.getDate()} de ${MESES[x.getMonth()]}"><small>${DIAS[x.getDay()]}</small><b>${x.getDate()}</b><small>${MESES[x.getMonth()]}</small></button>`).join('') +
  `<button type="button" class="day" aria-pressed="false" data-i="x"><small>Otro</small><b>+</b><small>día</small></button>`;
$('#b-slots').innerHTML = HORAS.map(h => `<button type="button" class="slot" aria-pressed="false" data-v="${h}">${h}</button>`).join('') + `<button type="button" class="slot alt" aria-pressed="false" data-v="Otro horario (cita previa)">Otro horario</button>`;
const pick = (box, el) => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === el));
const dayTxt = () => B.day === 'x' ? 'Otro día (cita previa)' : B.day != null ? `${DIAS[days[B.day].getDay()]} ${days[B.day].getDate()} de ${MESES[days[B.day].getMonth()]}` : '';
const usd = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
const sv = () => SERVICIOS_AGENDA.find(x => x.t === B.serv) || null;
const paqs = () => (sv() && sv().paq) || null;
const esSesion = () => !sv() || sv().sesion;
const paq = () => (paqs() || []).find(x => x.id === B.paq) || null;
const hNum = h => { const [a, b] = h.split(':'); return +a + (+b || 0) / 60; };
const slotsFit = () => {
  const p = paq();
  $('#b-slots').querySelectorAll('.slot:not(.alt)').forEach(b => {
    const off = !!p && !!p.horas && hNum(b.dataset.v) + p.horas > CIERRE;
    b.disabled = off;
    if (off && B.hora === b.dataset.v) { B.hora = ''; b.setAttribute('aria-pressed', 'false'); }
  });
};
const renderPaq = () => {
  const ps = paqs(), ses = esSesion();
  $('#b-dayF').hidden = !ses; $('#b-slotF').hidden = !ses;
  $('#b-datF legend').textContent = ses ? '4. Tus datos' : '2. Tus datos';
  $('#b-paqF legend').textContent = ps && ps.length > 1 ? (ses ? '¿Cuántas horas?' : '¿Qué necesitas?') : 'Precio';
  if (ps && ps.length === 1) B.paq = ps[0].id;
  $('#b-paqF').hidden = !ps;
  if (!ps) { B.paq = null; $('#b-paq').innerHTML = ''; slotsFit(); return; }
  if (!ps.some(x => x.id === B.paq)) B.paq = null;
  $('#b-paq').innerHTML = ps.map(x => `<button type="button" class="chip paq" aria-pressed="${x.id === B.paq}" data-v="${x.id}"><b>${esc(x.txt)}</b> <span>${usd(x.precio)}</span></button>`).join('');
  slotsFit();
};
const conCom = n => Math.ceil(Math.round(n / (1 - COMISION) * 1e6) / 1e4) / 100;
const dosPartes = () => { const p = paq(); return !!p && p.partes !== false && B.modo === '2'; };
const renderModo = () => {
  const p = paq(), ok = !!p && p.partes !== false;
  $('#b-modoF').hidden = !ok;
  if (!ok) B.modo = '1';
  $('#b-modo').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === B.modo));
};
const precioTxt = () => {
  const p = paq(); if (!p) return '';
  if (!dosPartes()) return `${p.txt} · ${usd(p.precio)} · Pago completo (en línea ${usd(conCom(p.precio))} con comisión de tarjeta)`;
  const h = p.precio / 2;
  return `${p.txt} · ${usd(p.precio)} · 2 pagos de ${usd(h)} (en línea ${usd(conCom(h))} c/u con comisión de tarjeta)`;
};
const bMsg = () => `Hola Good Vibes, ${esSesion() ? 'quiero agendar una sesión' : 'quiero pedir un trabajo'}.\n\nServicio: ${B.serv}${paq() ? `\nPaquete: ${precioTxt()}` : ''}${esSesion() ? `\nDía: ${dayTxt()}\nHora: ${B.hora}` : ''}\nArtista: ${$('#b-nombre').value.trim()}${$('#b-tel').value.trim() ? `\nMi WhatsApp: ${$('#b-tel').value.trim()}` : ''}`;
const bUpd = () => {
  const p = paq();
  $('#bSum').textContent = !esSesion() ? `${B.serv}${p ? ' · ' + p.txt : ''}` : B.serv && B.day != null && B.hora ? `${B.serv} · ${dayTxt()} · ${B.hora}` : 'Elige servicio, día y hora.';
  $('#bPrice').hidden = !p;
  let link = '';
  if (p) {
    const dos = dosPartes(), ahora = dos ? p.precio / 2 : p.precio, cobro = conCom(ahora);
    $('#bTot').textContent = usd(p.precio);
    $('#bAntL').textContent = dos ? 'Primer pago (50%)' : 'Pago completo';
    $('#bAnt').textContent = usd(ahora);
    $('#bRestL').textContent = dos ? (esSesion() ? 'Segundo pago, en la sesión' : 'Segundo pago, al entregar') : 'Saldo';
    $('#bRest').textContent = usd(p.precio - ahora); $('#bRest').parentElement.hidden = !dos;
    $('#bFee').innerHTML = `Pago en línea con tarjeta: <b>${usd(ahora)}</b> + comisión de Payphone 5.75% (<b>${usd(cobro - ahora)}</b>) = <b>${usd(cobro)}</b>${dos ? ' por cada pago' : ''}.`;
    link = PAGO_LINKS[ahora] || '';
    $('#bPay').innerHTML = `Pagar ${usd(cobro)} en línea <b>→</b>`;
  } else if (B.serv && !paqs()) { $('#bSum').textContent += ' · Precio a medida: te cotizamos por WhatsApp'; }
  $('#bPay').hidden = !link; if (link) $('#bPay').href = link;
  const cal = (p && p.cal) || (esSesion() ? BOOKING_URL : '');
  $('#bCal').hidden = !cal; if (cal) $('#bCal').href = cal;
  $('#bErr').textContent = '';
};
$('#b-serv').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { B.serv = b.dataset.v; pick($('#b-serv'), b); renderPaq(); renderModo(); bUpd(); } });
$('#b-paq').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { B.paq = b.dataset.v; pick($('#b-paq'), b); slotsFit(); renderModo(); bUpd(); } });
$('#b-modo').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { B.modo = b.dataset.v; renderModo(); bUpd(); } });
$('#b-days').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { B.day = b.dataset.i === 'x' ? 'x' : +b.dataset.i; pick($('#b-days'), b); bUpd(); } });
$('#b-slots').addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.disabled) { B.hora = b.dataset.v; pick($('#b-slots'), b); bUpd(); } });
if (WA_NUM) $('#bNote').textContent = 'Se abre WhatsApp con tu solicitud ya escrita: solo tócale enviar. Tu fecha queda separada cuando confirmamos tu pago.';
$('#book').addEventListener('submit', e => {
  e.preventDefault();
  const p = !B.serv ? 'Elige un servicio.' : paqs() && !paq() ? 'Elige una opción.' : esSesion() && B.day == null ? 'Elige un día.' : esSesion() && !B.hora ? 'Elige una hora.' : !$('#b-nombre').value.trim() ? 'Escribe tu nombre artístico.' : '';
  if (p) { $('#bErr').textContent = p; return; }
  sendWA(bMsg());
  $('#bSum').textContent = '¡Listo! Si WhatsApp no se abrió, escríbenos al 099 404 7135.';
});

// ===== Menú =====
const burger = $('#burger'), menu = $('#menu');
const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); document.body.classList.toggle('lock', o); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

// ===== Asistente de propuesta =====
const O = {
  serv: [['Grabar voces', 'grabacion'], ['Producción / beat', 'produccion'], ['Mezcla y master', 'mezcla'], ['Lanzamiento completo', 'lanzamiento'], ['Video o contenido', 'video'], ['Aún no sé, asesórame', 'asesoria']],
  cant: [['1 tema', 'Un single'], ['2 a 3 temas', 'Varios singles'], ['EP', '4 a 6 temas'], ['Álbum', '7 temas o más']],
  cuando: [['Este mes', 'Lo antes posible'], ['El próximo mes', 'Con algo de tiempo'], ['En 2 a 3 meses', 'Planificando'], ['Sin apuro', 'Solo estoy averiguando']]
};
const opt = (name, type, v, sub) => `<div class="opt"><input type="${type}" name="${name}" id="${name}-${esc(v)}" value="${esc(v)}"><label for="${name}-${esc(v)}">${esc(v)}${sub ? `<small>${esc(sub)}</small>` : ''}</label></div>`;
$('#o-serv').innerHTML = O.serv.map(o => opt('serv', 'checkbox', o[0])).join('');
$('#o-cant').innerHTML = O.cant.map(o => opt('cant', 'radio', o[0], o[1])).join('');
$('#o-cuando').innerHTML = O.cuando.map(o => opt('cuando', 'radio', o[0], o[1])).join('');

document.addEventListener('click', e => {
  const b = e.target.closest('[data-pick]'); if (!b) return;
  const lab = O.serv.find(o => o[1] === b.dataset.pick)?.[0];
  const box = lab && document.getElementById('serv-' + lab);
  if (box) box.checked = true;
});

let step = 1;
const W = $('#wiz'), err = $('#err');
const vals = n => [...W.querySelectorAll(`[name=${n}]:checked`)].map(i => i.value);
const msg = () => {
  const n = $('#f-nombre').value.trim(), c = $('#f-ciudad').value.trim(), l = $('#f-link').value.trim(), x = $('#f-nota').value.trim();
  return `Hola Good Vibes, quiero una propuesta.\n\nArtista: ${n}${c ? `\nCiudad: ${c}` : ''}\nNecesito: ${vals('serv').join(', ')}\nCantidad: ${vals('cant')[0]}\nPara: ${vals('cuando')[0]}${l ? `\nMi música: ${l}` : ''}${x ? `\nNota: ${x}` : ''}`;
};
const show = () => {
  W.querySelectorAll('.step').forEach(s => s.classList.toggle('on', +s.dataset.s === step));
  $('#barI').style.width = (Math.min(step, 4) / 4 * 100) + '%';
  $('#stepN').textContent = step < 5 ? `Paso ${step} de 4` : 'Listo';
  $('#back').style.visibility = step > 1 ? 'visible' : 'hidden';
  $('#go').style.display = step < 5 ? '' : 'none';
  $('#go').textContent = step === 4 ? 'Ver mi solicitud' : 'Siguiente';
  err.textContent = '';
  if (step === 5) {
    const m = msg();
    $('#sum').textContent = m;
    $('#sendWa').href = waHref(m);
  }
};
const check = () => {
  if (step === 1 && !vals('serv').length) return 'Elige al menos una opción.';
  if (step === 2 && !vals('cant').length) return 'Elige cuántos temas.';
  if (step === 3 && !vals('cuando').length) return 'Elige una fecha aproximada.';
  if (step === 4 && !$('#f-nombre').value.trim()) return 'Escribe tu nombre artístico.';
  return '';
};
W.addEventListener('submit', e => { e.preventDefault(); const p = check(); if (p) { err.textContent = p; return; } step++; show(); });
$('#back').addEventListener('click', () => { step = Math.max(1, step - 1); show(); });
$('#copy').addEventListener('click', e => {
  const b = e.currentTarget;
  navigator.clipboard.writeText(msg()).then(() => b.textContent = 'Copiado', () => b.textContent = 'Selecciona y copia el texto');
});
show();
$('#sendWa').addEventListener('click', e => { e.preventDefault(); sendWA(msg()); });

// ===== Header =====
const hdr = $('#hdr');
let lastY = 0;
const onScroll = y => {
  hdr.classList.toggle('solid', y > 40);
  hdr.classList.toggle('hide', y > 500 && y > lastY && !menu.classList.contains('open'));
  lastY = y;
};

// ===== Imagen flotante de servicios =====
const fl = $('#svcImg'), flImg = fl.querySelector('img');
if (fine) {
  document.querySelectorAll('.svc-i').forEach(a => {
    a.addEventListener('mouseenter', () => { flImg.src = a.dataset.img; fl.classList.add('on'); });
    a.addEventListener('mouseleave', () => fl.classList.remove('on'));
  });
}

// ===== Animaciones =====
const hasG = window.gsap && window.ScrollTrigger;
const finishLoader = () => document.documentElement.classList.add('done');

if (!hasG || reduce) {
  finishLoader();
  addEventListener('scroll', () => onScroll(scrollY), {passive: true});
} else {
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  // scroll suave
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({duration: 1.15, smoothWheel: true});
    lenis.on('scroll', e => { ScrollTrigger.update(); onScroll(e.scroll); });
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const el = id.length > 1 && document.querySelector(id);
      if (el) { e.preventDefault(); setMenu(false); lenis.scrollTo(el, {offset: id === '#inicio' ? 0 : -60, duration: 1.4}); }
    }));
  } else {
    addEventListener('scroll', () => onScroll(scrollY), {passive: true});
  }

  // cursor
  const cur = $('#cursor');
  if (fine) {
    const cx = gsap.quickTo(cur, 'x', {duration: .25, ease: 'power3'}), cy = gsap.quickTo(cur, 'y', {duration: .25, ease: 'power3'});
    const fx = gsap.quickTo(fl, 'x', {duration: .6, ease: 'power3'}), fy = gsap.quickTo(fl, 'y', {duration: .6, ease: 'power3'});
    addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY); fx(e.clientX); fy(e.clientY); });
    document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,label,.art')));
  }

  // preloader + entrada del hero
  const heroLines = gsap.utils.toArray('#heroT .ln > span');
  gsap.set(heroLines, {yPercent: 110});
  gsap.set('[data-intro]', {y: 30, autoAlpha: 0});
  gsap.set('.hero-v', {scale: 1.25});
  const counter = {v: 0};
  const intro = gsap.timeline({paused: true})
    .to('#loader', {clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut'})
    .to('.hero-v', {scale: 1.08, duration: 2.2, ease: 'expo.out'}, '-=.6')
    .to(heroLines, {yPercent: 0, duration: 1.2, stagger: .12, ease: 'expo.out'}, '-=2')
    .to('[data-intro]', {y: 0, autoAlpha: 1, duration: 1, stagger: .1, ease: 'power3.out'}, '-=1')
    .add(finishLoader);
  gsap.to(counter, {
    v: 100, duration: 1.6, ease: 'power2.inOut',
    onUpdate: () => { $('#ldN').textContent = Math.round(counter.v); $('#ldB').style.width = counter.v + '%'; },
    onComplete: () => intro.play()
  });

  // títulos: líneas que suben desde una máscara
  document.querySelectorAll('.split').forEach(h => {
    if (window.SplitText) {
      SplitText.create(h, {type: 'lines', mask: 'lines', autoSplit: true, onSplit: s => gsap.from(s.lines, {yPercent: 105, duration: 1.1, stagger: .1, ease: 'expo.out', scrollTrigger: {trigger: h, start: 'top 85%'}})});
    } else {
      gsap.from(h, {y: 60, autoAlpha: 0, duration: 1, scrollTrigger: {trigger: h, start: 'top 85%'}});
    }
  });

  // aparición de bloques
  gsap.set('.rv', {autoAlpha: 0});
  ScrollTrigger.batch('.rv', {start: 'top 88%', onEnter: els => gsap.fromTo(els, {y: 40, autoAlpha: 0}, {y: 0, autoAlpha: 1, duration: 1, stagger: .12, ease: 'power3.out', overwrite: true})});

  // parallax en imágenes
  gsap.utils.toArray('[data-par]').forEach(img => {
    gsap.fromTo(img, {yPercent: -+img.dataset.par / 2}, {yPercent: +img.dataset.par / 2, ease: 'none', scrollTrigger: {trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true}});
  });
  gsap.to('.hero-in', {yPercent: 30, autoAlpha: .2, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});


  // marquesinas que aceleran con la velocidad del scroll
  const rows = document.querySelectorAll('.row, .tick-t, .big-t');
  ScrollTrigger.create({
    onUpdate: st => {
      const v = Math.min(Math.abs(st.getVelocity()) / 600, 4);
      rows.forEach(r => r.getAnimations().forEach(a => { a.playbackRate = 1 + v; }));
      gsap.to('.art .ph', {skewX: gsap.utils.clamp(-6, 6, st.getVelocity() / -300), duration: .4, overwrite: true});
    }
  });

  // proceso en scroll horizontal
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const track = $('#procT');
    const dist = () => track.scrollWidth - innerWidth;
    gsap.to(track, {x: () => -dist(), ease: 'none', scrollTrigger: {trigger: '.proc', start: 'top top', end: () => '+=' + dist(), pin: '.proc-pin', scrub: 1, invalidateOnRefresh: true}});
  });

  // los títulos de servicios se desplazan suave al entrar
  gsap.utils.toArray('.svc-i h3').forEach((h, i) => gsap.from(h, {xPercent: i % 2 ? 8 : -8, ease: 'none', scrollTrigger: {trigger: h, start: 'top bottom', end: 'top 60%', scrub: true}}));

  addEventListener('load', () => ScrollTrigger.refresh());
}
}

{
// ===== Configuración =====
// Número de WhatsApp del estudio con código de país, sin + ni espacios (ej. 5939XXXXXXXX)
const WHATSAPP = '';
// Cifras de la sección de números (cámbialas por las reales)
const STATS = [[5, '+', 'Años creando'], [60, '+', 'Artistas'], [250, '+', 'Canciones'], [1, 'M+', 'Reproducciones']];
// Artistas de la Familia GV: [foto, nombre, rol]
const FAMILIA = Array.from({length: 22}, (_, i) => [`img/fam/${String(i + 1).padStart(2, '0')}.jpg`, 'Artista GV', ['Voz', 'Rap', 'Productor', 'Cantautora'][i % 4]]);

const SERVICIOS = [
  {id: 'grabacion', img: 'img/grabacion.jpg', t: 'Grabación', d: 'Cabina tratada y un productor que te dirige para sacar tu mejor toma.', tags: 'Dirección vocal · Afinación · Edición'},
  {id: 'produccion', img: 'img/prod.jpg', t: 'Producción', d: 'Beats desde cero o producción sobre tu idea, en el género que quieras.', tags: 'Beats originales · Arreglos · Urbano y pop'},
  {id: 'mezcla', img: 'img/mezcla.jpg', t: 'Mezcla y master', d: 'El volumen, la claridad y el golpe que piden Spotify, radio y redes.', tags: 'Mezcla · Master · Revisiones'},
  {id: 'lanzamiento', img: 'img/equipo.jpg', t: 'Lanzamiento', d: 'Te acompañamos con todo lo que tu canción necesita para salir.', tags: 'Portada · Distribución · Plan de estreno'},
  {id: 'video', img: 'img/neon2.jpg', t: 'Contenido', d: 'Videos de sesión y piezas para redes grabadas en el estudio.', tags: 'Sesiones GV · Reels · Detrás de cámaras'}
];
const PASOS = [
  ['Nos mandas tu demo', 'Una nota de voz, una maqueta o solo la letra. Lo escuchamos y te decimos qué necesita.', 'img/fam/16.jpg'],
  ['Sesión en el estudio', 'Grabamos y producimos juntos, con dirección y buena vibra.', 'img/fam/05.jpg'],
  ['Mezcla y master', 'Le damos el sonido final para que compita con lo que suena en plataformas.', 'img/mezcla.jpg'],
  ['Estreno', 'Portada, distribución y plan de lanzamiento para que tu tema llegue a más gente.', 'img/familia2.jpg']
];
const TICK = ['Grabación', 'Producción', 'Beats', 'Mezcla', 'Master', 'Lanzamientos', 'Sesiones GV', 'Familia GV'];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// ===== Contenido =====
$('#yr').textContent = new Date().getFullYear();
$('#tick').innerHTML = [...TICK, ...TICK, ...TICK, ...TICK].map(w => `<span>${w}</span>`).join('');
$('#stats').innerHTML = STATS.map(s => `<div class="stat"><b data-n="${s[0]}" data-s="${esc(s[1])}">${s[0]}${esc(s[1])}</b><span>${esc(s[2])}</span></div>`).join('');
const art = a => `<figure class="art"><div class="ph"><img src="${a[0]}" alt="${esc(a[1])}" loading="lazy"></div><figcaption>${esc(a[1])}<small>${esc(a[2])}</small></figcaption></figure>`;
const half = Math.ceil(FAMILIA.length / 2);
const r1 = FAMILIA.slice(0, half), r2 = FAMILIA.slice(half);
$('#row1').innerHTML = [...r1, ...r1].map(art).join('');
$('#row2').innerHTML = [...r2, ...r2].map(art).join('');
$('#svcL').innerHTML = SERVICIOS.map(s => `<li><a class="svc-i" href="#propuesta" data-pick="${s.id}" data-img="${s.img}"><img class="thumb" src="${s.img}" alt="" loading="lazy"><h3>${s.t}</h3><p>${s.d}<span class="tags">${s.tags}</span></p><span class="go">→</span></a></li>`).join('');
$('#procT').insertAdjacentHTML('beforeend', PASOS.map((p, i) => `<article class="pc"><img src="${p[2]}" alt="" loading="lazy"><span class="n">${i + 1}</span><h3>${p[0]}</h3><p>${p[1]}</p></article>`).join(''));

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
    const wa = $('#sendWa');
    if (WHATSAPP) wa.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`; else wa.style.display = 'none';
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
if (WHATSAPP) {
  $('#fab').href = `https://wa.me/${WHATSAPP}`;
  $('#waTxt').innerHTML = `<a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a>`;
}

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

  // contadores
  document.querySelectorAll('.stat b').forEach(b => {
    const n = +b.dataset.n, s = b.dataset.s, o = {v: 0};
    b.textContent = '0' + s;
    gsap.to(o, {v: n, duration: 2.2, ease: 'power3.out', scrollTrigger: {trigger: b, start: 'top 90%'}, onUpdate: () => b.textContent = Math.round(o.v) + s});
  });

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

/**
 * Good Vibes Music: recibe los registros de la landing, los guarda en una hoja
 * privada de Google y manda el ebook por correo. Pasos en LEEME.md.
 */

// Cuando tengas el grupo, pega aqui su enlace (https://chat.whatsapp.com/...) y sale un boton al final.
var GRUPO_WHATSAPP = '';

var COLUMNAS = ['Primer registro', 'Último registro', 'Nombre', 'Correo', 'WhatsApp', 'Perfil',
  'Ebooks pedidos', 'Acepta promociones', 'Fecha de aceptación', 'Código'];
var C = { PRIMERO: 0, ULTIMO: 1, NOMBRE: 2, CORREO: 3, TELEFONO: 4, PERFIL: 5, EBOOKS: 6, PROMOS: 7, FECHA_PROMOS: 8, CODIGO: 9 };

var EBOOKS = {
  'voz': ['Tu voz, grabada como se merece', 'Cantante', 'Good-Vibes-VOZ.pdf'],
  'coro': ['El coro que se pega', 'Cantante', 'Good-Vibes-CORO.pdf'],
  'maqueta': ['Tu maqueta desde el celular', 'Cantante', 'Good-Vibes-MAQUETA.pdf'],
  'adlibs': ['El mapa de tus voces', 'Cantante', 'Good-Vibes-ADLIBS.pdf'],
  'lanzamiento': ['30 días para tu lanzamiento', 'Cantante', 'Good-Vibes-LANZAMIENTO.pdf'],
  'regalias': ['Tu música, tu plata', 'Cantante', 'Good-Vibes-REGALIAS.pdf'],
  'errores': ['Que te rinda el estudio', 'Cantante', 'Good-Vibes-ERRORES.pdf'],
  'sonido': ['Encuentra tu sonido', 'Cantante', 'Good-Vibes-SONIDO.pdf'],
  'artista': ['Preséntate como artista', 'Cantante', 'Good-Vibes-ARTISTA.pdf'],
  'mezcla': ['Voces claras en la mezcla', 'Productor', 'Good-Vibes-MEZCLA.pdf'],
  'plantilla': ['Plantilla GV para voces', 'Productor', 'GV-Plantilla-Voces.zip'],
  'precio': ['Ponle precio a tu beat', 'Productor', 'Good-Vibes-PRECIO.pdf'],
  'beats': ['Exclusivo o licencia', 'Productor', 'Good-Vibes-BEATS.pdf'],
  '808': ['808 y kick sin pelea', 'Productor', 'Good-Vibes-808.pdf'],
  'stems': ['Stems que no regresan', 'Productor', 'Good-Vibes-STEMS.pdf'],
  'estudio': ['Tu home studio por etapas', 'Productor', 'Good-Vibes-ESTUDIO.pdf'],
  'cabina': ['Dirige en la cabina', 'Productor', 'Good-Vibes-CABINA.pdf'],
  'splits': ['Hoja de splits', 'Productor', 'Good-Vibes-SPLITS.pdf'],
  'reto': ['Termina tu beat en 7 días', 'Productor', 'Good-Vibes-RETO.pdf']
};

/** PASO 1. Crea la hoja de contactos y la carpeta de ebooks. Se puede correr otra vez sin perder nada. */
function configurar() {
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('HOJA')) {
    var libro = SpreadsheetApp.create('Contactos Good Vibes Music');
    var hoja = libro.getSheets()[0].setName('Contactos');
    hoja.appendRow(COLUMNAS);
    hoja.setFrozenRows(1);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold');
    p.setProperty('HOJA', libro.getId());
  }
  if (!p.getProperty('CARPETA')) p.setProperty('CARPETA', DriveApp.createFolder('Ebooks Good Vibes').getId());
  Logger.log('TUS CONTACTOS: ' + SpreadsheetApp.openById(p.getProperty('HOJA')).getUrl());
  Logger.log('SUBE LOS EBOOKS AQUÍ: ' + DriveApp.getFolderById(p.getProperty('CARPETA')).getUrl());
}

/** PASO 2. Dice si falta algun ebook en la carpeta. */
function revisar() {
  var faltan = Object.keys(EBOOKS).filter(function (k) { return !archivo_(EBOOKS[k][2]); });
  Logger.log(faltan.length ? 'FALTAN: ' + faltan.map(function (k) { return EBOOKS[k][2]; }).join(', ') : 'TODO LISTO: están los 19 ebooks.');
  Logger.log('Correos que puedes mandar hoy: ' + MailApp.getRemainingDailyQuota());
}

function doPost(e) {
  try {
    return json_(registrar_(JSON.parse(e.postData.contents)));
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'No pudimos enviarlo. Inténtalo de nuevo en un momento.' });
  }
}

function registrar_(d) {
  if (d.web) return { ok: true, enviado: true, archivos: [] }; // campo trampa: es un robot
  var ebook = Object.prototype.hasOwnProperty.call(EBOOKS, d.ebook) ? EBOOKS[d.ebook] : null;
  var nombre = String(d.nombre || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  var correo = String(d.correo || '').trim().toLowerCase().slice(0, 120);
  var telefono = String(d.telefono || '');
  if (!ebook || !nombre) return { ok: false, error: 'Faltan datos.' };
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(correo)) return { ok: false, error: 'Revisa tu correo.' };
  if (!/^\+\d{9,15}$/.test(telefono)) return { ok: false, error: 'Revisa tu número de WhatsApp.' };

  // Maximo 6 pedidos por hora con el mismo correo, para que nadie lo use para molestar a otro.
  var cache = CacheService.getScriptCache(), clave = 'n:' + Utilities.base64EncodeWebSafe(correo).slice(0, 200);
  var veces = Number(cache.get(clave) || 0);
  if (veces >= 6) return { ok: false, error: 'Ya pediste varios. Revisa tu correo o prueba en una hora.' };
  cache.put(clave, String(veces + 1), 3600);

  var contacto = guardar_(d.ebook, ebook, nombre, correo, telefono, d.promos === true);

  // El contacto ya quedo guardado: si falla el correo o el archivo, no se pierde.
  var f = archivo_(ebook[2]), enviado = false, archivos = [];
  if (!f) {
    console.error('Falta el archivo ' + ebook[2]);
    return { ok: false, error: 'Ya tenemos tus datos, pero el archivo no está disponible. Escríbenos por Instagram y te lo mandamos.' };
  }
  try {
    f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    archivos.push({ url: 'https://drive.google.com/uc?export=download&id=' + f.getId() });
  } catch (err) { console.error(err); }
  try {
    if (MailApp.getRemainingDailyQuota() > 0) { correo_(ebook[0], nombre, correo, f, contacto); enviado = true; }
  } catch (err) { console.error(err); }
  if (!enviado && !archivos.length) return { ok: false, error: 'Ya tenemos tus datos, pero falló el envío. Escríbenos por Instagram y te lo mandamos.' };
  return { ok: true, enviado: enviado, archivos: archivos, grupo: GRUPO_WHATSAPP };
}

function guardar_(id, ebook, nombre, correo, telefono, promos) {
  var candado = LockService.getScriptLock();
  candado.waitLock(20000);
  try {
    var hoja = hoja_(), datos = hoja.getDataRange().getValues(), ahora = new Date(), palabra = id.toUpperCase();
    for (var i = 1; i < datos.length; i++) {
      var r = datos[i];
      if (String(r[C.CORREO]).toLowerCase() !== correo) continue;
      // Persona que ya estaba: se suma el ebook. El nombre y el telefono que dio primero no se pisan.
      var lista = String(r[C.EBOOKS]).split(', ').filter(String);
      if (lista.indexOf(palabra) < 0) lista.push(palabra);
      if (String(r[C.PERFIL]).indexOf(ebook[1]) < 0) r[C.PERFIL] = r[C.PERFIL] ? r[C.PERFIL] + ' y ' + ebook[1].toLowerCase() : ebook[1];
      r[C.EBOOKS] = lista.join(', ');
      r[C.ULTIMO] = ahora;
      if (!r[C.TELEFONO]) r[C.TELEFONO] = telefono;
      if (!r[C.CODIGO]) r[C.CODIGO] = Utilities.getUuid();
      if (promos && r[C.PROMOS] !== 'Sí') { r[C.PROMOS] = 'Sí'; r[C.FECHA_PROMOS] = ahora; }
      escribir_(hoja, i + 1, r);
      return { codigo: r[C.CODIGO], promos: r[C.PROMOS] === 'Sí' };
    }
    var codigo = Utilities.getUuid();
    escribir_(hoja, hoja.getLastRow() + 1, [ahora, ahora, nombre, correo, telefono, ebook[1], palabra, promos ? 'Sí' : 'No', promos ? ahora : '', codigo]);
    return { codigo: codigo, promos: promos };
  } finally {
    SpreadsheetApp.flush();
    candado.releaseLock();
  }
}

/** Nombre, correo, telefono, etc. se escriben como texto, para que un "+593" o un "=" no se vuelva formula. */
function escribir_(hoja, fila, valores) {
  var rango = hoja.getRange(fila, 1, 1, COLUMNAS.length);
  rango.setNumberFormats([valores.map(function (v, i) { return i === C.PRIMERO || i === C.ULTIMO || i === C.FECHA_PROMOS ? 'yyyy-mm-dd hh:mm' : '@'; })]);
  rango.setValues([valores]);
}

function correo_(titulo, nombre, correo, f, contacto) {
  var baja = contacto.promos ? ScriptApp.getService().getUrl() + '?baja=' + encodeURIComponent(contacto.codigo) : '';
  var zip = /\.zip$/.test(f.getName()) ? 'Descomprime el ZIP y abre primero la guía en PDF.' : 'Va adjunto en este correo.';
  var texto = 'Hola, ' + nombre + ':\n\nAquí está "' + titulo + '". ' + zip +
    '\n\n¿Quieres grabar o producir con nosotros? Escríbenos SESIÓN por Instagram: https://ig.me/m/goodvibesmusicst\n\nGood Vibes Music' +
    (baja ? '\n\nPara dejar de recibir promociones: ' + baja : '');
  var html = '<div style="font-family:Montserrat,Arial,sans-serif;font-size:16px;line-height:1.5;color:#231B34;max-width:520px">' +
    '<p>Hola, ' + esc_(nombre) + ':</p><p>Aquí está <b>' + esc_(titulo) + '</b>. ' + zip + '</p>' +
    '<p>¿Quieres grabar o producir con nosotros? <a href="https://ig.me/m/goodvibesmusicst" style="color:#EC1946;font-weight:bold">Escríbenos SESIÓN por Instagram</a>.</p>' +
    '<p><b>Good Vibes Music</b></p>' +
    (baja ? '<p style="font-size:13px;color:#6b6478"><a href="' + esc_(baja) + '" style="color:#6b6478">Dejar de recibir promociones</a></p>' : '') + '</div>';
  MailApp.sendEmail({ to: correo, subject: 'Tu regalo: ' + titulo, body: texto, htmlBody: html, name: 'Good Vibes Music', attachments: [f.getBlob()] });
}

/** Pagina para darse de baja. Pide un clic, porque algunos correos abren los enlaces solos. */
function doGet(e) {
  var codigo = e && e.parameter && e.parameter.baja;
  var cuerpo = codigo
    ? '<p id="t">¿Quieres dejar de recibir promociones de Good Vibes Music?</p><button id="b">Sí, darme de baja</button>' +
      '<script>var c=' + JSON.stringify(String(codigo)).replace(/</g, '\\u003c') + ';document.getElementById("b").onclick=function(){var b=this;b.disabled=true;' +
      'google.script.run.withSuccessHandler(function(){b.remove();document.getElementById("t").textContent="Listo. Ya no te mandaremos promociones."})' +
      '.withFailureHandler(function(){b.disabled=false;document.getElementById("t").textContent="No se pudo. Inténtalo de nuevo."}).darDeBaja(c)}</script>'
    : '<p>Good Vibes Music: el registro está activo.</p>';
  return HtmlService.createHtmlOutput('<div style="font:18px Arial,sans-serif;max-width:480px;margin:60px auto;padding:0 20px">' + cuerpo + '</div>')
    .setTitle('Good Vibes Music').addMetaTag('viewport', 'width=device-width,initial-scale=1');
}

function darDeBaja(codigo) {
  var candado = LockService.getScriptLock();
  candado.waitLock(20000);
  try {
    var hoja = hoja_(), datos = hoja.getDataRange().getValues();
    for (var i = 1; i < datos.length; i++) {
      if (codigo && datos[i][C.CODIGO] === codigo) hoja.getRange(i + 1, C.PROMOS + 1).setValue('Baja');
    }
  } finally {
    SpreadsheetApp.flush();
    candado.releaseLock();
  }
}

function hoja_() { return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('HOJA')).getSheetByName('Contactos'); }
function archivo_(nombre) {
  var it = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('CARPETA')).getFilesByName(nombre);
  return it.hasNext() ? it.next() : null;
}
function esc_(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

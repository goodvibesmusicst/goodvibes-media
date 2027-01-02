/**
 * Good Vibes Music: recibe los registros de la landing, los guarda en una hoja
 * privada de Google y manda el ebook por correo. Pasos en LEEME.md.
 */

// Cuando tengas el grupo, pega aqui su enlace (https://chat.whatsapp.com/...) y sale un boton al final.
var GRUPO_WHATSAPP = '';

// Las imagenes del correo salen de la pagina publicada.
var SITIO = 'https://goodvibesmusicst.github.io/goodvibes-media/';

var COLUMNAS = ['Primer registro', 'Último registro', 'Nombre', 'Correo', 'WhatsApp', 'Perfil',
  'Ebooks pedidos', 'Acepta promociones', 'Fecha de aceptación', 'Código'];
var C = { PRIMERO: 0, ULTIMO: 1, NOMBRE: 2, CORREO: 3, TELEFONO: 4, PERFIL: 5, EBOOKS: 6, PROMOS: 7, FECHA_PROMOS: 8, CODIGO: 9 };

var EBOOKS = {
  'voz': ['Tu voz, grabada como se merece', 'Cantante', 'Good-Vibes-VOZ.pdf', 'guía'],
  'coro': ['El coro que se pega', 'Cantante', 'Good-Vibes-CORO.pdf', 'guía'],
  'maqueta': ['Tu maqueta desde el celular', 'Cantante', 'Good-Vibes-MAQUETA.pdf', 'guía'],
  'adlibs': ['El mapa de tus voces', 'Cantante', 'Good-Vibes-ADLIBS.pdf', 'guía'],
  'lanzamiento': ['30 días para tu lanzamiento', 'Cantante', 'Good-Vibes-LANZAMIENTO.pdf', 'guía'],
  'regalias': ['Tu música, tu plata', 'Cantante', 'Good-Vibes-REGALIAS.pdf', 'guía'],
  'errores': ['Que te rinda el estudio', 'Cantante', 'Good-Vibes-ERRORES.pdf', 'guía'],
  'sonido': ['Encuentra tu sonido', 'Cantante', 'Good-Vibes-SONIDO.pdf', 'guía'],
  'artista': ['Preséntate como artista', 'Cantante', 'Good-Vibes-ARTISTA.pdf', 'plantilla'],
  'mezcla': ['Voces claras en la mezcla', 'Productor', 'Good-Vibes-MEZCLA.pdf', 'guía'],
  'plantilla': ['Plantilla GV para voces', 'Productor', 'GV-Plantilla-Voces.zip', 'plantilla'],
  'precio': ['Ponle precio a tu beat', 'Productor', 'Good-Vibes-PRECIO.pdf', 'guía'],
  'beats': ['Exclusivo o licencia', 'Productor', 'Good-Vibes-BEATS.pdf', 'guía'],
  '808': ['808 y kick sin pelea', 'Productor', 'Good-Vibes-808.pdf', 'guía'],
  'stems': ['Stems que no regresan', 'Productor', 'Good-Vibes-STEMS.pdf', 'guía'],
  'estudio': ['Tu home studio por etapas', 'Productor', 'Good-Vibes-ESTUDIO.pdf', 'guía'],
  'cabina': ['Dirige en la cabina', 'Productor', 'Good-Vibes-CABINA.pdf', 'guía'],
  'splits': ['Hoja de splits', 'Productor', 'Good-Vibes-SPLITS.pdf', 'hoja'],
  'reto': ['Termina tu beat en 7 días', 'Productor', 'Good-Vibes-RETO.pdf', 'reto']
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
    if (MailApp.getRemainingDailyQuota() > 0) { correo_(d.ebook, ebook, nombre, correo, f, contacto, archivos.length ? archivos[0].url : ''); enviado = true; }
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

function correo_(id, ebook, nombre, correo, f, contacto, url) {
  var titulo = ebook[0], tipo = ebook[3], reto = tipo === 'reto';
  var baja = contacto.promos ? ScriptApp.getService().getUrl() + '?baja=' + encodeURIComponent(contacto.codigo) : '';
  var esZip = /\.zip$/.test(f.getName());
  var entrega = 'Aquí está tu ' + tipo + '. Va ' + (reto ? 'adjunto' : 'adjunta') + ' en este correo' +
    (esZip ? ': descomprime el ZIP y abre primero la guía en PDF.' : ' para que ' + (reto ? 'lo' : 'la') + ' guardes.');
  var invita = '¿Quieres grabar o producir con nosotros? Responde este correo con la palabra SESIÓN y te contamos cómo agendar.';
  var texto = 'Hola, ' + nombre + ':\n\n' + titulo + '\n' + entrega + (url ? '\n\nTambién puedes descargar desde aquí: ' + url : '') + '\n\n' + invita +
    '\n\nGood Vibes Music\n099 404 7135\nhttps://goodvibesmusicst.com\nInstagram y Facebook: goodvibesmusicst\nLunes a viernes, 9:30 a 18:00. Otros días u horas, con cita previa.' +
    (baja ? '\n\nPara dejar de recibir promociones: ' + baja : '');
  MailApp.sendEmail({ to: correo, subject: 'Tu regalo: ' + titulo, body: texto,
    htmlBody: html_(id, titulo, tipo, nombre, entrega, invita, url, baja), name: 'Good Vibes Music', attachments: [f.getBlob()] });
}

/** Tablas y estilos en cada etiqueta: es lo que entienden Gmail, Outlook y Apple Mail. */
function html_(id, titulo, tipo, nombre, entrega, invita, url, baja) {
  var letra = "font-family:Montserrat,'Helvetica Neue',Arial,sans-serif;";
  var p = '<p style="margin:0 0 18px;' + letra + 'font-size:17px;line-height:1.55;color:#231B34">';
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ECEAF0"><tr><td align="center" style="padding:20px 10px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:560px">' +
    '<tr><td bgcolor="#0B0A10"><img src="' + SITIO + 'assets/correo/' + id + '.jpg" alt="' + esc_(titulo) + '" width="560" style="display:block;width:100%;height:auto;border:0;' + letra + 'font-size:24px;font-weight:bold;color:#ffffff"></td></tr>' +
    '<tr><td style="padding:30px 28px 12px">' +
    p + 'Hola, <b>' + esc_(nombre) + '</b>:</p>' + p + entrega + '</p>' +
    (url ? '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="#EC1946" style="border-radius:10px"><a href="' + esc_(url) + '" style="display:block;padding:16px 12px;' + letra + 'font-size:20px;font-weight:bold;color:#ffffff;text-decoration:none">Descargar mi ' + tipo + '</a></td></tr></table><div style="height:26px;line-height:26px">&nbsp;</div>' : '') +
    p + invita.replace('SESIÓN', '<b style="color:#EC1946">SESIÓN</b>') + '</p></td></tr>' +
    '<tr><td style="padding:0 28px 26px">' + firma_() + '</td></tr></table>' +
    (baja ? '<p style="margin:16px 0 0;' + letra + 'font-size:13px;color:#5D566C"><a href="' + esc_(baja) + '" style="color:#5D566C">Dejar de recibir promociones</a></p>' : '') +
    '</td></tr></table>';
}

/** La firma de siempre: logo, linea y datos. */
function firma_() {
  var letra = "font-family:Montserrat,'Helvetica Neue',Arial,sans-serif;font-size:13px;line-height:1.65;color:#231B34;";
  var enlace = 'style="color:#231B34;text-decoration:none;font-weight:bold"';
  return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #DDD9E4" width="100%"><tr>' +
    '<td width="112" valign="middle" style="padding:20px 12px 0 0"><img src="' + SITIO + 'assets/correo/firma-logo.png" alt="Good Vibes Music" width="112" style="display:block;border:0"></td>' +
    '<td valign="middle" style="padding:20px 0 0"><div style="border-left:2px solid #EC1946;padding-left:12px;' + letra + '">' +
    '<a href="tel:+593994047135" ' + enlace + '>099 404 7135</a><br>' +
    '<a href="https://goodvibesmusicst.com" ' + enlace + '>goodvibesmusicst.com</a><br>' +
    '<a href="https://www.instagram.com/goodvibesmusicst/" ' + enlace + '>@goodvibesmusicst</a><br>' +
    'Lunes a viernes, 9:30 a 18:00<br>Otros días, con cita previa</div></td></tr></table>';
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

// Prueba Codigo.gs con un Google simulado: node tools/landing/probar.mjs
import fs from "node:fs"; import vm from "node:vm"; import assert from "node:assert/strict";
import { ebooks } from "./ebooks.mjs";
let filas = [], correos = [], cuota = 100, falta = false, fallaMail = false, n = 0;
const props = {}, cache = {}, formatos = {};
const hoja = {
  setName() { return this }, appendRow(r) { filas.push(r) }, setFrozenRows() {}, getLastRow: () => filas.length,
  getDataRange: () => ({ getValues: () => filas.map(r => [...r]) }),
  getRange: (f, c) => ({ setFontWeight() {}, setNumberFormats(x) { formatos[f] = x[0] }, setValues(v) { filas[f - 1] = [...v[0]] }, setValue(v) { filas[f - 1][c - 1] = v } }),
};
const libro = { getId: () => "L", getUrl: () => "u", getSheets: () => [hoja], getSheetByName: () => hoja };
const carpeta = { getId: () => "C", getUrl: () => "u", getFilesByName: (nombre) => ({ hasNext: () => !falta, next: () => ({ getId: () => "F-" + nombre, getName: () => nombre, getBlob: () => nombre, setSharing() {} }) }) };
const g = {
  console: { error() {} }, Logger: { log() {} },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] ?? null, setProperty(k, v) { props[k] = v } }) },
  SpreadsheetApp: { create: () => libro, openById: () => libro, flush() {} },
  DriveApp: { createFolder: () => carpeta, getFolderById: () => carpeta, Access: {}, Permission: {} },
  CacheService: { getScriptCache: () => ({ get: k => cache[k] ?? null, put(k, v) { cache[k] = v } }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  Utilities: { getUuid: () => "id" + ++n, base64EncodeWebSafe: s => Buffer.from(s).toString("base64url") },
  MailApp: { getRemainingDailyQuota: () => cuota, sendEmail(m) { if (fallaMail) throw Error("x"); correos.push(m) } },
  ScriptApp: { getService: () => ({ getUrl: () => "https://x/exec" }) },
  ContentService: { MimeType: {}, createTextOutput: s => ({ setMimeType: () => JSON.parse(s) }) },
  HtmlService: { createHtmlOutput: h => ({ h, setTitle() { return this }, addMetaTag() { return this } }) },
};
vm.createContext(g); vm.runInContext(fs.readFileSync(new URL("./Codigo.gs", import.meta.url), "utf8"), g);
const post = (d) => g.doPost({ postData: { contents: typeof d === "string" ? d : JSON.stringify(d) } });
const base = { ebook: "voz", nombre: "Ana", correo: "Ana@Mail.com", telefono: "+593991234567", promos: false, web: "" };

g.configurar(); g.configurar(); assert.equal(filas.length, 1);
let r = post(base);
assert.deepEqual([r.ok, r.enviado, r.archivos.length], [true, true, 1]);
assert.deepEqual(filas[1].slice(2, 8), ["Ana", "ana@mail.com", "+593991234567", "Cantante", "VOZ", "No"]);
assert.equal(formatos[2][4], "@");
assert.ok(!correos[0].body.includes("baja="));
// misma persona, otro ebook, ahora acepta; no se duplica ni se pisan sus datos
post({ ...base, ebook: "808", nombre: "Otro", telefono: "+10000000000", promos: true });
assert.equal(filas.length, 2);
assert.deepEqual(filas[1].slice(2, 8), ["Ana", "ana@mail.com", "+593991234567", "Cantante y productor", "VOZ, 808", "Sí"]);
assert.ok(correos[1].body.includes("?baja=" + filas[1][9]));
// no marcar la casilla despues no quita el permiso ya dado; la baja si
post(base); assert.equal(filas[1][7], "Sí"); assert.equal(filas[1][6], "VOZ, 808");
g.darDeBaja(""); g.darDeBaja("nada"); assert.equal(filas[1][7], "Sí");
g.darDeBaja(filas[1][9]); assert.equal(filas[1][7], "Baja");
post(base); assert.equal(filas[1][7], "Baja");
// limite por correo
post(base); post(base); assert.equal(post(base).ok, false);
// robots y datos malos no guardan nada
const antes = filas.length;
post({ ...base, correo: "r@r.com", web: "x" });
for (const malo of [{ correo: "a@b" }, { correo: "a@b.com,c@d.com" }, { telefono: "123" }, { ebook: "constructor" }, { nombre: " " }]) assert.equal(post({ ...base, correo: "z@z.com", ...malo }).ok, false);
assert.equal(post("{").ok, false); assert.equal(filas.length, antes);
// sin cuota o con falla del correo: queda guardado y se descarga
cuota = 0; r = post({ ...base, correo: "b@b.com" }); assert.deepEqual([r.ok, r.enviado, r.archivos.length], [true, false, 1]);
cuota = 9; fallaMail = true; r = post({ ...base, correo: "c@c.com" }); assert.deepEqual([r.ok, r.enviado], [true, false]); fallaMail = false;
falta = true; r = post({ ...base, correo: "d@d.com" }); assert.equal(r.ok, false); assert.equal(filas.at(-1)[3], "d@d.com"); falta = false;
// HTML escapado
post({ ...base, correo: "e@e.com", nombre: "<b>x" }); assert.ok(!correos.at(-1).htmlBody.includes("<b>x"));
assert.ok(!g.doGet({ parameter: { baja: "</script><script>" } }).h.includes("</script><script>"));
// las palabras y los archivos coinciden con las paginas
assert.deepEqual(Object.keys(g.EBOOKS).sort(), ebooks.map(e => e.id).sort());
for (const e of ebooks) { assert.equal(g.EBOOKS[e.id][3], e.tipo); assert.ok(fs.existsSync(new URL(`../../docs/assets/correo/${e.id}.jpg`, import.meta.url))); }
if (process.argv[2]) for (const [id, promos] of [["voz", true], ["plantilla", false], ["reto", false]]) { // muestras para verlas en el navegador
  post({ ...base, ebook: id, correo: id + "@m.com", promos }); fs.writeFileSync(`${process.argv[2]}/${id}.html`, correos.at(-1).htmlBody); 
  // firma suelta, para pegarla en la configuracion de Gmail
  fs.writeFileSync(`${process.argv[2]}/firma-gmail.html`, `<!doctype html><meta charset="utf-8"><title>Firma Good Vibes Music</title><body style="margin:40px;background:#fff">${g.firma_().replace("border-top:1px solid #DDD9E4", "")}`);
}
console.log("Todo bien");

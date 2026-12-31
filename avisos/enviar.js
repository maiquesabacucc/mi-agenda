// Envía al móvil los avisos de orbital y enciende el despertador de luz. Lo ejecuta GitHub Actions
// (.github/workflows/avisos.yml).
// Cada cuenta prepara su lista en la app (users/<id>/private/pushPlan); aquí solo se hace cada cosa a su hora, una sola vez.
// Se recorren la cuenta dueña (config/owner) y cada amigo invitado (invites/<correo>) que ya ha confirmado su correo.
// También descarga los calendarios que cada cuenta ha conectado (calendarios.js) y las noches del reloj de la cuenta dueña (noches.js).
// El repositorio es público y sus registros también: no se escribe en ellos nada de nadie (ni correos, ni identificadores).
const admin = require('firebase-admin');
const webpush = require('web-push');
const { syncCalendars } = require('./calendarios');
const { syncNoches } = require('./noches');

const VAPID_PUBLIC = 'BPk4Y2G_EssfIHo-tZOb2UlaFjN0VR5h6aFy-UiWE-Xo-H1-m3elCdkLiMDRqYKNLUMcDnrb136j2L8PsjdodfE';
const SITE = 'https://maiquesabacucc.github.io/mi-agenda/';
const GOVEE = 'https://openapi.api.govee.com/router/api/v1';
// cron-job.org lo lanza cada 5 minutos (y GitHub, por su cuenta, de vez en cuando):
// cada ejecución se encarga de los próximos 6 minutos
const WINDOW = 6 * 60e3;
const sleep = ms => new Promise(r => setTimeout(r, Math.max(0, ms)));
let failed = false;   // si algo falla en una cuenta, las demás siguen, pero la ejecución sale en rojo en GitHub

async function main() {
  const sa = process.env.FIREBASE_SERVICE_ACCOUNT, priv = process.env.VAPID_PRIVATE_KEY;
  if (!sa || !priv) { console.log('::warning::Faltan los secretos FIREBASE_SERVICE_ACCOUNT o VAPID_PRIVATE_KEY: no se envía nada.'); return; }
  admin.initializeApp({ credential: admin.credential.cert(JSON.parse(sa)) });
  webpush.setVapidDetails(SITE, VAPID_PUBLIC, priv.trim());
  const db = admin.firestore();

  const people = await accounts(db);
  if (!people.length) { console.log('La agenda aún no tiene cuenta.'); return; }
  const until = Date.now() + WINDOW;
  let sent = 0;
  // Los calendarios conectados (Google, Outlook…) se descargan a la vez, sin retrasar los avisos.
  // Un enlace que ya no funciona no pone la ejecución en rojo: se ve en la app de esa persona.
  const cals = Promise.all(people.map(p => syncCalendars(p.user).catch(e => {
    failed = true;
    console.log('Los calendarios de una cuenta no se han podido revisar:', e.code || 'error');
    return {};
  })));
  // Las noches del reloj (Google Health), solo de la cuenta dueña. Si falla, los avisos siguen
  const nights = noches(people[0]);

  for (;;) {
    let lit = 0, next = Infinity;
    for (const p of people) {
      try {
        const r = await round(p);
        sent += r.sent; lit += r.lit; next = Math.min(next, r.next);
      } catch (e) {
        failed = true;
        console.log('Una cuenta no se ha podido revisar en esta vuelta:', e.code || e.message);
      }
    }
    if (Date.now() > until) break;
    if (!lit && next > until) break;
    await sleep(lit ? 60e3 : Math.min(next - Date.now(), 60e3));
  }
  for (const p of people) await cleanup(p.user).catch(() => {});
  const synced = await cals, ok = synced.reduce((a, r) => a + (r.done || 0), 0), bad = synced.reduce((a, r) => a + (r.bad || 0), 0);
  if (ok || bad) console.log(`Calendarios actualizados: ${ok}${bad ? `. Sin poder actualizar: ${bad}` : ''}`);
  if (await nights) console.log('Sueño del reloj: actualizado.');
  console.log(`Avisos enviados en esta ejecución: ${sent}`);
  if (failed) process.exitCode = 1;
}

/* ---------- las noches del reloj ---------- */
// people[0] es siempre la cuenta dueña. En el registro solo sale si ha ido bien o el tipo de fallo
async function noches(p, op = {}) {
  const dia = new Date().toISOString().slice(0, 10), at = Date.now();
  const avisa = () => sendOnce(p.user, { id: `sueno-${dia}`, at, title: 'orbital ya no recibe tus noches', body: 'Google pide que des el permiso otra vez. Abre «Conectar orbital» en el ordenador.', url: './' });
  try { return !!(await syncNoches(p.user, { avisa, ...op })).nuevas; }
  catch (e) {
    console.log('El sueño del reloj no se ha podido leer:', ['permiso', 'secreto', 'red', 'google'].includes(e.tipo) ? e.tipo : 'error');
    return false;
  }
}

/* ---------- las cuentas ---------- */
// La cuenta dueña y los amigos invitados, con las mismas condiciones que firestore.rules:
// el correo tiene que estar en invites/ y estar confirmado. Si quitas una invitación, deja de recibir avisos.
async function accounts(db) {
  const owner = (await db.doc('config/owner').get()).get('uid');
  if (!owner) return [];
  const uids = [owner];
  const mails = (await db.collection('invites').get()).docs.map(d => ({ email: d.id }));
  for (let i = 0; i < mails.length; i += 100) {   // Firebase deja buscar hasta 100 cuentas de una vez
    try {
      const { users } = await admin.auth().getUsers(mails.slice(i, i + 100));
      users.forEach(u => { if (u.emailVerified && !u.disabled && !uids.includes(u.uid)) uids.push(u.uid); });
    } catch (e) {
      failed = true;
      console.log('No se han podido leer las cuentas invitadas:', e.code || e.message);
    }
  }
  return Promise.all(uids.map(async uid => {
    const user = db.collection('users').doc(uid);
    // La clave de Govee de los secretos de GitHub es solo de la cuenta dueña;
    // cada amigo usa la que haya pegado en su app (private/govee), si la tiene
    let key = uid === owner ? (process.env.GOVEE_API_KEY || '').trim() : '';
    if (!key) key = String((await user.collection('private').doc('govee').get()).get('key') || '').trim();
    return { user, goveeKey: key, lamp: undefined, handled: new Set() };
  }));
}

// Una vuelta para una cuenta: manda lo que toque y dice cuándo es lo siguiente
async function round(p) {
  const { user, handled } = p;
  // Se vuelve a leer en cada vuelta: si cambias algo en la app, el aviso cambia o desaparece
  const [plan, sunDoc] = await Promise.all([user.collection('private').doc('pushPlan').get(), user.collection('private').doc('sunrise').get()]);
  const items = plan.get('items') || [];
  const sun = sunDoc.data() || {};
  const now = Date.now();
  const pushes = items.filter(x => x.kind !== 'luz');
  // Sin bombilla conectada no hay amanecer que hacer
  const lights = p.goveeKey ? items.filter(x => x.kind === 'luz') : [];
  // La alarma real de esta noche (la pone el atajo al acostarte): el resumen de la mañana sale a esa hora
  // y, con la bombilla conectada, el amanecer acaba justo entonces
  const alarms = await realAlarms(user, sun);
  for (const [day, ms] of Object.entries(alarms)) {
    const m = pushes.find(x => x.id === `m-${day}`);
    if (m) { m.at = ms; m.exp = ms + 2 * 3600e3; }
    if (sun.on && p.goveeKey) lights.push({ id: `luz-${day}`, kind: 'luz', at: ms - (Number(sun.minutes) || 30) * 60e3, end: ms, exp: ms + 20 * 60e3 });
  }

  let sent = 0;
  for (const it of pushes.filter(x => !handled.has(x.id) && x.at <= now && x.exp > now)) {
    handled.add(it.id);
    const r = await sendOnce(user, it);
    if (r === true) sent++;
    else if (r === 'retry') handled.delete(it.id);   // se reintenta en la siguiente vuelta o ejecución
  }
  const lit = lights.filter(x => x.at <= now && now < x.exp);
  for (const l of lit) await sunriseStep(p, l, now);

  const next = [...pushes.filter(x => !handled.has(x.id) && x.at > now && x.exp > now), ...lights.filter(x => x.at > now)]
    .map(x => x.at).sort((a, b) => a - b)[0];
  return { sent, lit: lit.length, next: next || Infinity };
}

// Cada cosa hecha deja una marca; si otra ejecución ya la hizo, la marca existe y no se repite
async function markOnce(user, id, at) {
  try { await user.collection('pushLog').doc(id).create({ at, sent: Date.now() }); return true; }
  catch { return false; }
}

// Si no llega a ningún dispositivo por un fallo pasajero, se quita la marca para reintentarlo
// mientras el aviso siga valiendo (antes se daba por enviado y se perdía)
async function sendOnce(user, it) {
  if (!await markOnce(user, it.id, it.at)) return false;
  const subs = await user.collection('push').get();
  const payload = JSON.stringify({ title: it.title, body: it.body, url: it.url || './', tag: it.id });
  let ok = false, temp = false;
  await Promise.all(subs.docs.map(async d => {
    const s = d.data();
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: s.keys }, payload, { TTL: 3600, urgency: 'high' });
      ok = true;
    } catch (e) {
      // El dispositivo ya no acepta avisos (app borrada o permiso quitado): se olvida
      if (e.statusCode === 404 || e.statusCode === 410) await d.ref.delete();
      else { temp = true; console.log('Un dispositivo no ha aceptado el aviso. Código:', e.statusCode || e.code || 'desconocido'); }
    }
  }));
  if (!ok && temp) {
    await user.collection('pushLog').doc(it.id).delete().catch(() => {});
    return 'retry';
  }
  return ok;
}

/* ---------- la alarma real de cada noche ---------- */
// El atajo «Me voy a dormir» deja "clave|dormir|<fecha ISO con su zona horaria>|HH:MM" en el buzón;
// si la app ya lo ha recogido, está en "sleep/<día en que te levantas>". Se devuelve { día: momento de la alarma }.
const pad2 = n => String(n).padStart(2, '0');
const isoDay = ms => new Date(ms).toISOString().slice(0, 10);
function alarmMoment(bedIso, hhmm) {
  const m = String(bedIso || '').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?(Z|[+-]\d{2}:?\d{2})$/);
  const t = String(hhmm || '').match(/(\d{1,2}):(\d{2})/);
  if (!m || !t) return null;
  const zone = m[5] === 'Z' ? 'Z' : m[5].replace(/^([+-]\d{2})(\d{2})$/, '$1:$2');
  const base = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + (Number(m[4]) >= 12 ? 1 : 0)));
  const day = `${base.getUTCFullYear()}-${pad2(base.getUTCMonth() + 1)}-${pad2(base.getUTCDate())}`;
  const ms = Date.parse(`${day}T${pad2(t[1])}:${t[2]}:00${zone}`);
  return isNaN(ms) ? null : { day, ms };
}
async function realAlarms(user, sun) {
  const out = {}, now = Date.now();
  // Las pruebas del atajo («Probar el atajo ahora» en la app) no son noches de verdad
  const test = Number(sun.testShortcut) || 0;
  const add = (bed, alarm) => {
    const b = Date.parse(bed);
    if (test && b > test - 60e3 && b < test + 20 * 60e3) return;
    const a = alarmMoment(bed, alarm);
    if (a && a.ms > now - 6 * 3600e3 && a.ms < now + 20 * 3600e3) out[a.day] = a.ms;
  };
  (await user.collection('inbox').get()).docs.forEach(d => {
    const p = String(d.get('raw') || '').split('|');
    if (p[1] === 'dormir') add(p[2], p[3]);
  });
  // De las noches guardadas solo sirven las de estos días (antes se leían todas en cada vuelta,
  // y con varias cuentas se gastaría la cuota gratis de Firebase)
  const days = [-1, 0, 1, 2].map(n => isoDay(now + n * 86400e3));
  const nights = await user.firestore.getAll(...days.map(d => user.collection('sleep').doc(d)));
  // La app guarda la fecha en UTC: se le pone la zona de la propia alarma con la hora de Madrid como referencia
  nights.forEach(d => {
    if (!d.exists) return;
    const bed = d.get('bed'), alarm = d.get('alarm');
    if (out[d.id] || !bed || !alarm) return;
    const local = new Date(bed).toLocaleString('sv-SE', { timeZone: 'Europe/Madrid' }).replace(' ', 'T');
    const offset = madridOffset(new Date(bed));
    add(`${local}${offset}`, alarm);
  });
  return out;
}
function madridOffset(date) {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Madrid', timeZoneName: 'longOffset' }).formatToParts(date).find(x => x.type === 'timeZoneName');
  const m = p && p.value.match(/GMT([+-]\d{2}):?(\d{2})?/);
  return m ? `${m[1]}:${m[2] || '00'}` : '+01:00';
}

/* ---------- despertador de luz (bombilla Govee) ---------- */
// Cada cuenta usa su propia clave y su propia bombilla
async function govee(key, path, body) {
  const res = await fetch(GOVEE + path, {
    method: body ? 'POST' : 'GET',
    headers: { 'Govee-API-Key': key, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || (json.code && json.code !== 200)) throw new Error(`Govee respondió ${res.status} ${json.code || ''}`.trim());
  return json;
}
// La bombilla se busca una vez por ejecución y cuenta
async function findLamp(p) {
  if (p.lamp !== undefined) return p.lamp;
  p.lamp = null;
  if (!p.goveeKey) return null;
  const list = (await govee(p.goveeKey, '/user/devices')).data || [];
  const cap = (d, inst) => (d.capabilities || []).find(c => c.instance === inst);
  const d = list.find(x => cap(x, 'brightness') && cap(x, 'colorTemperatureK'));
  if (!d) { console.log('No se ha encontrado ninguna bombilla con luz blanca regulable en una cuenta de Govee.'); return null; }
  const range = (cap(d, 'colorTemperatureK').parameters || {}).range || {};
  p.lamp = { sku: d.sku, device: d.device, kMin: Math.max(range.min || 2700, 2000), kMax: range.max || 6500 };
  return p.lamp;
}
const control = (p, type, instance, value) =>
  govee(p.goveeKey, '/device/control', { requestId: `${Date.now()}-${instance}`, payload: { sku: p.lamp.sku, device: p.lamp.device, capability: { type, instance, value } } });
async function lampIsOn(p) {
  const st = await govee(p.goveeKey, '/device/state', { requestId: `${Date.now()}-state`, payload: { sku: p.lamp.sku, device: p.lamp.device } });
  const c = ((st.payload || {}).capabilities || []).find(x => x.instance === 'powerSwitch');
  return !c || !c.state || c.state.value !== 0;
}
// Un paso del amanecer: del 1 % muy cálido al 100 % neutro, subiendo despacio al principio como el sol
async function sunriseStep(p, l, now) {
  const { user } = p;
  try {
    const lamp = await findLamp(p);
    if (!lamp) return;
    const log = user.collection('pushLog');
    if ((await log.doc(l.id + '-fin').get()).exists) return;
    const t = Math.min(1, Math.max(0, (now - l.at) / (l.end - l.at)));
    const kEnd = Math.min(4000, lamp.kMax);
    const bright = Math.max(1, Math.round(1 + 99 * Math.pow(t, 1.7)));
    const kelvin = Math.round(lamp.kMin + (kEnd - lamp.kMin) * t);
    if (await markOnce(user, l.id + '-on', l.at)) {
      await control(p, 'devices.capabilities.range', 'brightness', 1);
      await control(p, 'devices.capabilities.color_setting', 'colorTemperatureK', lamp.kMin);
      await control(p, 'devices.capabilities.on_off', 'powerSwitch', 1);
      console.log('Amanecer: empieza');
      return;
    }
    // Si la has apagado a mano, ya estás despierto: se deja apagada
    if (!await lampIsOn(p)) { await markOnce(user, l.id + '-fin', l.at); console.log('Amanecer: la bombilla está apagada, se termina'); return; }
    await control(p, 'devices.capabilities.color_setting', 'colorTemperatureK', kelvin);
    await control(p, 'devices.capabilities.range', 'brightness', bright);
    console.log(`Amanecer: ${Math.round(t * 100)} %`);
    if (t >= 1) await markOnce(user, l.id + '-fin', l.at);
  } catch (e) {
    console.log('Despertador de luz:', e.message);
  }
}

// Las marcas de más de 3 días ya no sirven
async function cleanup(user) {
  const old = await user.collection('pushLog').where('at', '<', Date.now() - 3 * 86400e3).limit(100).get();
  await Promise.all(old.docs.map(d => d.ref.delete()));
}

if (require.main === module) main().catch(e => { console.log('Error al enviar los avisos:', e.code || e.message); process.exitCode = 1; });
module.exports = { main, accounts, round, realAlarms, noches };   // para probarlo con datos falsos

// Calendarios conectados (Google, Outlook, iCloud…). Cada cuenta pega en la app el enlace privado iCal de
// sus calendarios (users/<id>/private/cals). Aquí se descargan cada media hora (o en cuanto añades uno), se leen
// los eventos de una semana atrás a dos meses adelante y se dejan en users/<id>/calext/<calendario>,
// que la app enseña en la Agenda y en Hoy.
// Solo se leen: nunca se cambia nada en esos calendarios.
// Los registros de GitHub son públicos: no se escribe en ellos ningún enlace, título, nombre ni identificador.
// Sin paquetes nuevos: el formato iCal (RFC 5545) se lee aquí mismo.
const https = require('https');
const dns = require('dns');
const net = require('net');
const zlib = require('zlib');
const crypto = require('crypto');

const EVERY = 30 * 60e3;              // cada media hora
const PAST = 7, AHEAD = 62;           // días hacia atrás y hacia delante
const MAX_CALS = 6;                   // calendarios por cuenta
const MAX_BYTES = 5 * 1024 * 1024;    // un calendario de más de 5 MB no se descarga
const MAX_EVENTS = 1500;              // eventos guardados por calendario (el documento no puede pasar de 1 MB)
const TIMEOUT = 15e3;

/* ---------- descargar, solo de direcciones públicas ---------- */
const fail = kind => Object.assign(new Error(kind), { kind });

// Nada de la red interna de GitHub ni del propio ordenador: solo direcciones públicas de internet
function isPublicIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return !(a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b < 128) || (a === 169 && b === 254)
      || (a === 172 && b >= 16 && b < 32) || (a === 192 && b === 168) || (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19)));
  }
  if (net.isIPv6(ip)) {
    const x = ip.toLowerCase();
    if (x.startsWith('::ffff:')) return isPublicIp(x.slice(7));
    return !(x === '::' || x === '::1' || /^f[cd]/.test(x) || /^fe[89ab]/.test(x) || x.startsWith('ff') || x.startsWith('64:ff9b'));
  }
  return false;
}
// Se comprueba la dirección justo al conectar (así un nombre no puede cambiar de dirección entre medias)
function safeLookup(host, opts, cb) {
  dns.lookup(host, { ...opts, all: true }, (err, list) => {
    if (err) return cb(err);
    const ok = list.filter(a => isPublicIp(a.address));
    if (!ok.length) return cb(Object.assign(new Error('blocked'), { code: 'BLOCKED' }));
    if (opts && opts.all) return cb(null, ok);
    cb(null, ok[0].address, ok[0].family);
  });
}
// El enlace tal como lo pega la persona: webcal:// es lo mismo que https://
function cleanUrl(raw) {
  let u;
  try { u = new URL(String(raw || '').trim().replace(/^webcals?:\/\//i, 'https://')); } catch { return null; }
  const host = u.hostname.replace(/^\[|\]$/g, '');
  if (u.protocol !== 'https:' || (u.port && u.port !== '443') || u.username || u.password || net.isIP(host)
    || /^localhost$|\.(local|localhost|internal|lan|home|arpa)$/i.test(host) || !host.includes('.')) return null;
  return u;
}
function download(raw, hops = 0) {
  return new Promise((resolve, reject) => {
    const u = cleanUrl(raw);
    if (!u) return reject(fail('direccion'));
    let done = false;
    const end = (fn, v) => { if (!done) { done = true; clearTimeout(timer); fn(v); } };
    const req = https.request(u, {
      method: 'GET', lookup: safeLookup, timeout: TIMEOUT,
      headers: { 'User-Agent': 'orbital-calendarios/1.0', Accept: 'text/calendar, text/plain;q=0.8, */*;q=0.5', 'Accept-Encoding': 'gzip, deflate' }
    }, res => {
      const code = res.statusCode;
      if (code >= 300 && code < 400 && res.headers.location) {
        res.resume();
        if (hops >= 3) return end(reject, fail('red'));
        let next;
        try { next = new URL(res.headers.location, u).href; } catch { return end(reject, fail('red')); }
        return end(resolve, download(next, hops + 1));
      }
      if ([401, 403, 404, 410].includes(code)) { res.resume(); return end(reject, fail('enlace')); }
      if (code !== 200) { res.resume(); return end(reject, fail('red')); }
      const chunks = [];
      let size = 0;
      res.on('data', c => {
        size += c.length;
        if (size > MAX_BYTES) { req.destroy(); end(reject, fail('grande')); } else chunks.push(c);
      });
      res.on('end', () => {
        try {
          let buf = Buffer.concat(chunks);
          const enc = String(res.headers['content-encoding'] || '').toLowerCase();
          const opt = { maxOutputLength: MAX_BYTES * 2 };
          if (enc === 'gzip') buf = zlib.gunzipSync(buf, opt);
          else if (enc === 'deflate') buf = zlib.inflateSync(buf, opt);
          end(resolve, buf.toString('utf8'));
        } catch { end(reject, fail('grande')); }
      });
      res.on('error', () => end(reject, fail('red')));
    });
    const timer = setTimeout(() => { req.destroy(); end(reject, fail('red')); }, TIMEOUT * 2);
    req.on('timeout', () => { req.destroy(); end(reject, fail('red')); });
    req.on('error', e => end(reject, e.code === 'BLOCKED' ? fail('direccion') : fail('red')));
    req.end();
  });
}

/* ---------- leer el formato iCal ---------- */
// Las líneas largas siguen en la siguiente empezando por un espacio
const unfold = text => text.replace(/\r\n?/g, '\n').replace(/\n[ \t]/g, '').split('\n');
// NOMBRE;PARAM=valor;PARAM="va:lor":VALOR
function parseLine(line) {
  let q = false, colon = -1;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') q = !q;
    else if (ch === ':' && !q) { colon = i; break; }
  }
  if (colon < 1) return null;
  const parts = line.slice(0, colon).match(/(?:[^;"]|"[^"]*")+/g) || [];
  const name = (parts.shift() || '').toUpperCase(), params = {};
  parts.forEach(p => { const eq = p.indexOf('='); if (eq > 0) params[p.slice(0, eq).toUpperCase()] = p.slice(eq + 1).replace(/^"|"$/g, ''); });
  return { name, params, value: line.slice(colon + 1) };
}
function parseICS(text) {
  if (!/BEGIN:VCALENDAR/i.test(String(text).slice(0, 4000))) throw fail('formato');
  const events = [], stack = [];
  let cur = null, calTz = '';
  for (const raw of unfold(text)) {
    const p = parseLine(raw);
    if (!p) continue;
    if (p.name === 'BEGIN') {
      const what = p.value.trim().toUpperCase();
      stack.push(what);
      if (what === 'VEVENT' && stack.length === 2) cur = {};
      continue;
    }
    if (p.name === 'END') {
      const what = stack.pop();
      if (what === 'VEVENT' && cur) { events.push(cur); cur = null; }
      continue;
    }
    // Lo de dentro de los avisos (VALARM) de cada evento no interesa
    if (cur && stack[stack.length - 1] === 'VEVENT') (cur[p.name] ||= []).push(p);
    else if (stack.length === 1 && p.name === 'X-WR-TIMEZONE') calTz = p.value.trim();
  }
  return { events, calTz };
}
const unescape = v => String(v || '').replace(/\\([\\;,nN])/g, (_, c) => c === 'n' || c === 'N' ? ' ' : c).replace(/\s+/g, ' ').trim();

/* ---------- zonas horarias ---------- */
// Outlook usa los nombres de Windows
const WINDOWS = {
  'Romance Standard Time': 'Europe/Madrid', 'W. Europe Standard Time': 'Europe/Berlin', 'Central Europe Standard Time': 'Europe/Budapest',
  'Central European Standard Time': 'Europe/Warsaw', 'GMT Standard Time': 'Europe/London', 'Greenwich Standard Time': 'Atlantic/Reykjavik',
  'E. Europe Standard Time': 'Europe/Chisinau', 'FLE Standard Time': 'Europe/Kiev', 'GTB Standard Time': 'Europe/Bucharest',
  'Russian Standard Time': 'Europe/Moscow', 'Turkey Standard Time': 'Europe/Istanbul', 'Morocco Standard Time': 'Africa/Casablanca',
  'UTC': 'UTC', 'Coordinated Universal Time': 'UTC', 'Eastern Standard Time': 'America/New_York', 'Central Standard Time': 'America/Chicago',
  'Mountain Standard Time': 'America/Denver', 'Pacific Standard Time': 'America/Los_Angeles', 'Atlantic Standard Time': 'America/Halifax',
  'Central Standard Time (Mexico)': 'America/Mexico_City', 'SA Pacific Standard Time': 'America/Bogota', 'Argentina Standard Time': 'America/Buenos_Aires',
  'Pacific SA Standard Time': 'America/Santiago', 'E. South America Standard Time': 'America/Sao_Paulo', 'Venezuela Standard Time': 'America/Caracas',
  'SA Western Standard Time': 'America/La_Paz', 'Tokyo Standard Time': 'Asia/Tokyo', 'China Standard Time': 'Asia/Shanghai',
  'India Standard Time': 'Asia/Kolkata', 'AUS Eastern Standard Time': 'Australia/Sydney'
};
const zoneOk = new Map();
function isZone(z) {
  if (!zoneOk.has(z)) { try { new Intl.DateTimeFormat('en-US', { timeZone: z }); zoneOk.set(z, true); } catch { zoneOk.set(z, false); } }
  return zoneOk.get(z);
}
function zoneOf(id) {
  if (!id) return '';
  const z = String(id).replace(/^"|"$/g, '').trim();
  if (WINDOWS[z]) return WINDOWS[z];
  if (/^[A-Za-z][\w+\-/]*$/.test(z) && isZone(z)) return z;
  const m = z.match(/([A-Za-z]+\/[A-Za-z_+\-]+(?:\/[A-Za-z_+\-]+)?)$/);   // /mozilla.org/20050126_1/Europe/Madrid
  return m && isZone(m[1]) ? m[1] : '';
}
const fmts = new Map();
function partsAt(ms, tz) {
  let f = fmts.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    fmts.set(tz, f);
  }
  const o = {};
  for (const x of f.formatToParts(new Date(ms))) o[x.type] = x.value;
  return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second };
}
// La hora de reloj w (en la zona tz) → el momento exacto, en milisegundos
function toInstant(w, tz) {
  const wall = Date.UTC(w.y, w.mo - 1, w.d, w.h || 0, w.mi || 0, w.s || 0);
  if (tz === 'UTC') return wall;
  const off = ms => { const p = partsAt(ms, tz); return Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s) - ms; };
  let t = wall - off(wall);
  const o2 = off(t);
  if (wall - o2 !== t) t = wall - o2;   // el día del cambio de hora
  return t;
}

/* ---------- fechas ---------- */
const DAY = 864e5;
const dayNum = (y, mo, d) => Math.round(Date.UTC(y, mo - 1, d) / DAY);
const ofDay = n => { const t = new Date(n * DAY); return { y: t.getUTCFullYear(), mo: t.getUTCMonth() + 1, d: t.getUTCDate() }; };
const weekday = n => ((n % 7) + 11) % 7;   // 0 = domingo (el 1-1-1970 fue jueves)
const monthLen = (y, mo) => new Date(Date.UTC(y, mo, 0)).getUTCDate();
const pad = n => String(n).padStart(2, '0');
const ymd = w => `${w.y}-${pad(w.mo)}-${pad(w.d)}`;

// DTSTART;VALUE=DATE:20261210 · DTSTART:20261210T090000Z · DTSTART;TZID=Europe/Madrid:20261210T090000
function parseWhen(p, defTz) {
  const v = String(p.value || '').trim();
  let m = v.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (m) return { allDay: true, y: +m[1], mo: +m[2], d: +m[3] };
  m = v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z)?$/i);
  if (!m) return null;
  return { allDay: false, y: +m[1], mo: +m[2], d: +m[3], h: +m[4], mi: +m[5], s: +(m[6] || 0), tz: m[7] ? 'UTC' : zoneOf(p.params.TZID) || defTz };
}
// P1W · P2D · PT1H30M · P1DT2H
function parseDur(v) {
  const m = String(v || '').trim().match(/^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/i);
  if (!m) return null;
  const ms = ((+(m[2] || 0) * 7 + +(m[3] || 0)) * 86400 + +(m[4] || 0) * 3600 + +(m[5] || 0) * 60 + +(m[6] || 0)) * 1000;
  return m[1] === '-' ? -ms : ms;
}

/* ---------- repeticiones (RRULE) ---------- */
const WD = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
function parseRule(v) {
  const r = {};
  String(v || '').split(';').forEach(kv => { const i = kv.indexOf('='); if (i > 0) r[kv.slice(0, i).trim().toUpperCase()] = kv.slice(i + 1).trim().toUpperCase(); });
  return r;
}
const nums = (v, ok) => String(v || '').split(',').map(x => parseInt(x, 10)).filter(n => Number.isFinite(n) && ok(n));
// Los días (contados desde 1970) en que toca, por orden, desde el primero; se para al pasar de `last`
function* ruleDays(start, rule, last) {
  const s0 = dayNum(start.y, start.mo, start.d);
  const every = Math.max(1, parseInt(rule.INTERVAL, 10) || 1);
  const byDay = String(rule.BYDAY || '').split(',').map(x => x.trim().match(/^([+-]?\d{1,2})?(MO|TU|WE|TH|FR|SA|SU)$/)).filter(Boolean).map(m => ({ n: m[1] ? parseInt(m[1], 10) : 0, wd: WD[m[2]] }));
  const byMonthDay = nums(rule.BYMONTHDAY, n => n !== 0 && Math.abs(n) <= 31);
  const byMonth = nums(rule.BYMONTH, n => n >= 1 && n <= 12);
  const setPos = nums(rule.BYSETPOS, n => n !== 0 && Math.abs(n) <= 366);
  const wds = new Set(byDay.map(x => x.wd));
  const keepMonth = n => !byMonth.length || byMonth.includes(ofDay(n).mo);
  const pick = list => {
    list = [...new Set(list)].sort((a, b) => a - b);
    if (!setPos.length) return list;
    return setPos.map(p => list[p > 0 ? p - 1 : list.length + p]).filter(x => x != null).sort((a, b) => a - b);
  };
  // Los días de un mes que cumplen la regla
  const inMonth = (y, mo) => {
    const len = monthLen(y, mo), first = dayNum(y, mo, 1);
    let out = [];
    if (byMonthDay.length) {
      out = byMonthDay.map(n => n > 0 ? n : len + 1 + n).filter(d => d >= 1 && d <= len).map(d => first + d - 1);
      if (byDay.length) out = out.filter(n => wds.has(weekday(n)));
    } else if (byDay.length) {
      byDay.forEach(({ n, wd }) => {
        const all = [];
        for (let d = 0; d < len; d++) if (weekday(first + d) === wd) all.push(first + d);
        if (!n) out.push(...all);
        else { const x = all[n > 0 ? n - 1 : all.length + n]; if (x != null) out.push(x); }
      });
    } else if (start.d <= len) out = [first + start.d - 1];
    return out;
  };
  const freq = rule.FREQ;
  if (!['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].includes(freq)) { yield s0; return; }
  yield s0;   // el primer día siempre cuenta
  for (let k = 0; k < 5000; k++) {
    let cands = [], periodStart;
    if (freq === 'DAILY') {
      periodStart = s0 + k * every;
      const n = periodStart;
      if (keepMonth(n) && (!wds.size || wds.has(weekday(n))) && (!byMonthDay.length || byMonthDay.includes(ofDay(n).d))) cands = [n];
    } else if (freq === 'WEEKLY') {
      const ws = s0 - ((weekday(s0) + 6) % 7) + k * 7 * every;   // lunes de esa semana
      periodStart = ws;
      cands = (wds.size ? [...wds] : [weekday(s0)]).map(wd => ws + ((wd + 6) % 7)).filter(keepMonth);
    } else if (freq === 'MONTHLY') {
      const t = start.mo - 1 + k * every, y = start.y + Math.floor(t / 12), mo = (t % 12) + 1;
      periodStart = dayNum(y, mo, 1);
      if (!byMonth.length || byMonth.includes(mo)) cands = inMonth(y, mo);
    } else {
      const y = start.y + k * every;
      periodStart = dayNum(y, 1, 1);
      (byMonth.length ? byMonth : [start.mo]).forEach(mo => cands.push(...inMonth(y, mo)));
    }
    if (periodStart > last) return;
    for (const n of pick(cands)) {
      if (n <= s0) continue;
      if (n > last) return;
      yield n;
    }
  }
}

/* ---------- los eventos de la ventana, en la hora de la persona ---------- */
const key = (...x) => crypto.createHash('sha1').update(x.join('|')).digest('base64url').slice(0, 10);
function expand(ics, userTz, now = Date.now()) {
  const tz = isZone(userTz) ? userTz : 'Europe/Madrid';
  const defTz = zoneOf(ics.calTz) || tz;
  const today = partsAt(now, tz), d0 = dayNum(today.y, today.mo, today.d);
  const firstDay = d0 - PAST, lastDay = d0 + AHEAD;
  const fromMs = toInstant(ofDay(firstDay), tz), toMs = toInstant(ofDay(lastDay + 1), tz);
  const one = (ev, k) => (ev[k] || [])[0];
  const out = [];

  // Las excepciones (una vez cambiada de hora o anulada) sustituyen a esa repetición
  const moved = new Map();
  const idOf = w => w.allDay ? `d${dayNum(w.y, w.mo, w.d)}` : `t${toInstant(w, w.tz)}`;
  ics.events.forEach(ev => {
    const rid = one(ev, 'RECURRENCE-ID'), uid = unescape((one(ev, 'UID') || {}).value);
    if (!rid) return;
    const w = parseWhen(rid, defTz);
    if (w) (moved.get(uid) || moved.set(uid, new Set()).get(uid)).add(idOf(w));
  });

  // Pone una vez del evento en sus días (si dura varios días, en cada uno)
  const place = (uid, title, loc, w, endW, durMs) => {
    if (w.allDay) {
      const s = dayNum(w.y, w.mo, w.d);
      let days = 1;
      if (endW && endW.allDay) days = dayNum(endW.y, endW.mo, endW.d) - s;
      else if (durMs != null) days = Math.round(durMs / DAY);
      days = Math.max(1, Math.min(days, 60));
      for (let n = Math.max(s, firstDay); n < s + days && n <= lastDay; n++) out.push({ k: key(uid, 'd', s, n), d: ymd(ofDay(n)), s: '', e: '', t: title, l: loc });
      return;
    }
    const a = toInstant(w, w.tz);
    let b = endW && !endW.allDay ? toInstant(endW, endW.tz) : durMs != null ? a + durMs : a;
    if (b < a) b = a;
    if (b <= fromMs && b !== a) return;
    if (a >= toMs) return;
    const A = partsAt(a, tz), B = partsAt(b, tz), da = dayNum(A.y, A.mo, A.d), db = dayNum(B.y, B.mo, B.d);
    const hm = p => `${pad(p.h)}:${pad(p.mi)}`;
    if (da === db || (db === da + 1 && B.h === 0 && B.mi === 0)) {
      // Lo normal: empieza y acaba el mismo día (o justo a medianoche)
      if (da >= firstDay && da <= lastDay) out.push({ k: key(uid, a), d: ymd(A), s: hm(A), e: b > a ? (db > da ? '00:00' : hm(B)) : '', t: title, l: loc });
      return;
    }
    // Cruza la medianoche: un trozo en cada día; los días enteros del medio, como de todo el día
    for (let n = Math.max(da, firstDay); n <= Math.min(db, lastDay); n++) {
      const D = ymd(ofDay(n));
      if (n === da) out.push({ k: key(uid, a, n), d: D, s: hm(A), e: '00:00', t: title, l: loc });
      else if (n === db) { if (B.h || B.mi) out.push({ k: key(uid, a, n), d: D, s: '00:00', e: hm(B), t: title, l: loc }); }
      else out.push({ k: key(uid, a, n), d: D, s: '', e: '', t: title, l: loc });
    }
  };

  for (const ev of ics.events) {
    if (String((one(ev, 'STATUS') || {}).value || '').trim().toUpperCase() === 'CANCELLED') continue;
    const ds = one(ev, 'DTSTART');
    const w = ds && parseWhen(ds, defTz);
    if (!w) continue;
    const uid = unescape((one(ev, 'UID') || {}).value) || key(ds.value, (one(ev, 'SUMMARY') || {}).value);
    const title = unescape((one(ev, 'SUMMARY') || {}).value).slice(0, 120) || 'Ocupado';
    const where = unescape((one(ev, 'LOCATION') || {}).value).slice(0, 80);
    const de = one(ev, 'DTEND'), endW = de ? parseWhen(de, defTz) : null;
    const durP = one(ev, 'DURATION'), durMs = durP ? parseDur(durP.value) : null;
    const rr = one(ev, 'RRULE');

    // Una excepción, o un evento de una sola vez
    if (one(ev, 'RECURRENCE-ID') || !rr) { place(uid, title, where, w, endW, durMs); continue; }

    // Se repite: cada vez a la misma hora de reloj de su zona (así no se mueve con el cambio de hora)
    const rule = parseRule(rr.value);
    const len = w.allDay ? null : endW && !endW.allDay ? toInstant(endW, endW.tz) - toInstant(w, w.tz) : durMs;
    const daysLen = w.allDay ? (endW && endW.allDay ? dayNum(endW.y, endW.mo, endW.d) - dayNum(w.y, w.mo, w.d) : durMs != null ? Math.round(durMs / DAY) : 1) : null;
    const count = parseInt(rule.COUNT, 10) || 0;
    const untilW = rule.UNTIL ? parseWhen({ value: rule.UNTIL, params: {} }, w.tz || defTz) : null;
    const untilMs = untilW ? (untilW.allDay ? toInstant({ ...untilW, h: 23, mi: 59, s: 59 }, w.tz || defTz) : toInstant(untilW, untilW.tz)) : Infinity;
    const skip = new Set(moved.get(uid) || []);
    (ev.EXDATE || []).forEach(x => String(x.value).split(',').forEach(v => {
      const e = parseWhen({ value: v, params: x.params }, w.tz || defTz);
      if (e) skip.add(idOf(e));
    }));
    // Las veces de hace mucho solo se cuentan (para COUNT), sin calcular su hora exacta
    const span = w.allDay ? daysLen : Math.ceil((len || 0) / DAY) + 1;
    const untilDay = untilW ? dayNum(untilW.y, untilW.mo, untilW.d) + 1 : Infinity;
    let n = 0;
    for (const day of ruleDays(w, rule, lastDay + 1)) {
      if (count && n >= count) break;
      n++;
      if (day > untilDay) break;
      if (day + span < firstDay - 1) continue;
      const at = { ...w, ...ofDay(day) };
      const ms = w.allDay ? toInstant({ ...at, h: 0, mi: 0, s: 0 }, tz) : toInstant(at, w.tz);
      if (ms > untilMs) break;
      if (skip.has(idOf(at))) continue;
      if (w.allDay) {
        if (day + daysLen - 1 < firstDay) continue;
        place(uid, title, where, at, null, daysLen * DAY);
      } else {
        if (ms + (len || 0) < fromMs) continue;
        place(uid, title, where, at, null, len);
      }
      if (out.length > MAX_EVENTS * 2) break;
    }
  }
  // Por orden de día y hora; si sobran, se quedan los más cercanos a hoy
  const todayS = ymd(today);
  out.sort((a, b) => a.d.localeCompare(b.d) || (a.s || '').localeCompare(b.s || '') || a.t.localeCompare(b.t));
  if (out.length <= MAX_EVENTS) return out;
  const future = out.filter(x => x.d >= todayS), past = out.filter(x => x.d < todayS);
  return [...past.slice(-Math.min(past.length, Math.floor(MAX_EVENTS / 10))), ...future].slice(0, MAX_EVENTS);
}

/* ---------- una cuenta ---------- */
// Lo hace en cada ejecución (cada 5 minutos), pero solo descarga si ha pasado media hora
// o si la app pide que se actualice ya (al añadir un calendario o con «Actualizar ahora»)
async function syncCalendars(user, now = Date.now()) {
  const ref = user.collection('private').doc('cals');
  const doc = await ref.get();
  if (!doc.exists) return { done: 0 };
  const { list = [], tz = 'Europe/Madrid', refresh = 0, synced = 0 } = doc.data() || {};
  // La app pone en refresh la hora del servidor de Firebase (no la del móvil, que puede ir adelantada o atrasada)
  const asked = refresh && typeof refresh.toMillis === 'function' ? refresh.toMillis() : Number(refresh) || 0;
  const due = !synced || asked > Number(synced) || now - Number(synced) >= EVERY - 60e3;
  if (!due) return { done: 0 };
  await ref.update({ synced: now });   // antes de descargar: otra ejecución a la vez no lo repite
  let done = 0, bad = 0;
  for (const c of (Array.isArray(list) ? list : []).slice(0, MAX_CALS)) {
    if (!c || typeof c.id !== 'string' || !/^[\w-]{1,40}$/.test(c.id) || c.on === false) continue;
    const out = user.collection('calext').doc(c.id);
    try {
      const events = expand(parseICS(await module.exports.download(c.url)), tz, now);
      await out.set({ events, n: events.length, at: now, tried: now, error: '' });
      done++;
    } catch (e) {
      bad++;
      // Lo que ya había se queda: solo se apunta por qué no se ha podido actualizar
      await out.set({ tried: now, error: e.kind || 'formato' }, { merge: true }).catch(() => {});
    }
  }
  return { done, bad };
}

// download se llama desde module.exports para poder probarlo sin red
module.exports = { syncCalendars, parseICS, expand, download, cleanUrl, isPublicIp, safeLookup, zoneOf, toInstant, ruleDays, parseRule, dayNum };

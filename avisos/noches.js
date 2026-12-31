// Las noches del reloj, desde Google Health. Lee el sueño de la cuenta dueña (solo leer) y lo deja en
// users/<id>/sleep/<día en que te levantas>, con el mismo formato que prepara la app, y las siestas en users/<id>/health/<día>.
// El permiso está en el secreto GOOGLE_HEALTH de GitHub. Sin ese secreto, esto no hace nada.
// Los registros de GitHub son públicos: aquí no se escribe ninguna hora, noche, clave ni respuesta de Google.
const crypto = require('crypto');

const GOOGLE = { token: 'https://oauth2.googleapis.com/token', salud: 'https://health.googleapis.com/v4' };
const PRIMERA = 35, SIEMPRE = 4;      // días hacia atrás la primera vez y las siguientes
const MANANA = 20 * 60e3, RESTO = 3 * 3600e3;   // por la mañana se mira más a menudo
const TIMEOUT = 20e3;
const FASE = { DEEP: 'P', LIGHT: 'L', REM: 'R', AWAKE: 'W', RESTLESS: 'W', ASLEEP: 'U' };

const fallo = tipo => Object.assign(new Error(tipo), { tipo });

/* ---------- el secreto ---------- */
// Una sola línea en base64 con { id, secreto, permiso }. La prepara «Conectar orbital» en el ordenador
function secreto(texto) {
  if (!texto || !String(texto).trim()) return null;
  try {
    const x = JSON.parse(Buffer.from(String(texto).trim(), 'base64').toString('utf8'));
    if (x.id && x.secreto && x.permiso) return x;
  } catch { /* no es la clave */ }
  throw fallo('secreto');
}

/* ---------- hablar con Google ---------- */
async function pide(url, op) {
  let r, j = {};
  try { r = await fetch(url, { ...op, signal: AbortSignal.timeout(TIMEOUT) }); } catch { throw fallo('red'); }
  try { j = await r.json(); } catch { /* sin texto */ }
  if (r.ok) return j;
  const e = j.error || {}, razon = [typeof e === 'string' ? e : e.status, ...((e.details || []).map(d => d.reason))].filter(Boolean).join(' ');
  // El permiso ya no vale: hay que darlo otra vez. Lo demás se vuelve a intentar solo
  if (/invalid_grant|invalid_client|unauthorized_client|ACCOUNT_NOT_LINKED|SCOPE_INSUFFICIENT/.test(razon) || r.status === 401) throw fallo('permiso');
  throw fallo('google');
}
async function descarga(K, dias, ahora, G) {
  const t = await pide(G.token, { method: 'POST', body: new URLSearchParams({ client_id: K.id, client_secret: K.secreto, refresh_token: K.permiso, grant_type: 'refresh_token' }) });
  if (!t.access_token) throw fallo('google');
  const cab = { headers: { authorization: 'Bearer ' + t.access_token, accept: 'application/json' } };
  const filter = `sleep.interval.civil_end_time >= "${new Date(ahora - dias * 86400e3).toISOString().slice(0, 10)}"`, out = [];
  for (let i = 0, pag = ''; i < 10; i++) {
    const j = await pide(`${G.salud}/users/me/dataTypes/sleep/dataPoints:reconcile?` + new URLSearchParams({ filter, pageSize: '25', ...(pag ? { pageToken: pag } : {}) }), cab);
    out.push(...(j.dataPoints || []));
    if (!(pag = j.nextPageToken)) break;
  }
  return out;
}

/* ---------- de los datos de Google a las noches de orbital ---------- */
// El día, en la hora del sitio donde dormiste (Google manda el desfase: «3600s»)
const diaDe = (ms, desfase) => new Date(ms + (parseInt(desfase, 10) || 0) * 1000).toISOString().slice(0, 10);

function sesion(p, ahora) {
  const s = (p && p.sleep) || {}, i = s.interval || {}, a = Date.parse(i.startTime), b = Date.parse(i.endTime);
  if (!(b > a) || b - a > 20 * 3600e3 || b > ahora + 3600e3) return null;
  const items = (s.stages || []).slice(0, 2000).map(x => ({ st: FASE[x.type], a: Date.parse(x.startTime), b: Date.parse(x.endTime) }))
    .filter(x => x.st && x.b > x.a && x.a >= a - 60e3 && x.b <= b + 60e3);
  // Sin detalle, cuenta como dormido de principio a fin
  if (!items.length) items.push({ st: 'U', a, b });
  const M = s.metadata || {};
  return { a, b, items, siesta: !!M.nap || M.mainSleep === false, dia: diaDe(b, i.endUtcOffset), empieza: diaDe(a, i.startUtcOffset) };
}

// Una noche en el formato de la app (analyzeSleep en index.html): minuto a minuto, fases, despertares y ciclos
function noche(items, ahora) {
  const fases = items.some(x => 'RPL'.includes(x.st)), sl = fases ? items.filter(x => x.st !== 'U') : items;
  const a = Math.min(...sl.map(x => x.a)), b = Math.max(...sl.map(x => x.b));
  const t0 = Math.floor(a / 60e3) * 60e3, len = Math.ceil((b - t0) / 60e3), M = new Array(len).fill('W'), orden = { W: 0, U: 1, L: 2, R: 3, P: 4 };
  sl.slice().sort((x, y) => orden[x.st] - orden[y.st]).forEach(x => {
    for (let m = Math.max(0, Math.floor((x.a - t0) / 60e3)); m < Math.min(len, Math.ceil((x.b - t0) / 60e3)); m++) M[m] = x.st;
  });
  const i0 = M.findIndex(s => s !== 'W');
  if (i0 < 0) return null;
  let i1 = len - 1;
  while (M[i1] === 'W') i1--;
  const N = M.slice(i0, i1 + 1), st = { W: 0, R: 0, L: 0, P: 0, U: 0 }, segs = [];
  let awak = 0, run = 0;
  N.forEach(s => {
    st[s]++;
    if (s === 'W') run++; else { if (run >= 5) awak++; run = 0; }
    const l = segs[segs.length - 1];
    if (l && l[0] === s) l[1]++; else segs.push([s, 1]);
  });
  const asleep = N.length - st.W, cyc = fases ? ciclos(N) : null;
  return {
    t0: t0 + i0 * 60e3, wake: t0 + (i1 + 1) * 60e3, asleep, st, waso: st.W, awak, lat: null, eff: Math.round(asleep / N.length * 100),
    seg: segs.map(([k, n]) => k + n).join(' '), stages: fases, cyc: cyc ? cyc.list.map(([x, y]) => `${x}-${y}`).join(' ') : null, wakeKind: cyc ? cyc.wakeKind : null,
    at: ahora, src: 'google'
  };
}

// Los ciclos, con las mismas reglas que findCycles en index.html
const REM_MIN = 5, NREM_MIN = 15, REM_JUNTOS = 15, DESPERTAR = 2;
function ciclos(N) {
  const S = N.slice(), rem = [], list = [];
  for (let i = 0, run = 0; i <= S.length; i++) {
    if (S[i] === 'W') { run++; continue; }
    if (run && run <= DESPERTAR && i - run > 0) for (let k = i - run; k < i; k++) S[k] = S[i - run - 1];
    run = 0;
  }
  S.forEach((s, i) => {
    if (s !== 'R') return;
    const l = rem[rem.length - 1];
    if (l && i - l.e <= REM_JUNTOS) l.e = i + 1; else rem.push({ s: i, e: i + 1 });
  });
  let start = 0;
  for (const r of rem.filter((r, k) => k === 0 || r.e - r.s >= REM_MIN)) {
    const nrem = S.slice(start, r.s).filter(x => x === 'L' || x === 'P' || x === 'U').length;
    if (nrem < NREM_MIN) { if (list.length) { list[list.length - 1][1] = r.e; start = r.e; } continue; }
    list.push([start, r.e]);
    start = r.e;
  }
  const tail = S.length - start, last10 = S.slice(-10);
  const wakeKind = list.length && tail <= 10 ? (last10.includes('R') && tail <= 2 ? 'rem' : 'fin') : last10.includes('P') ? 'prof' : 'medio';
  return { list, wakeKind };
}

// Todo lo que manda Google, repartido en noches (por el día en que te levantas) y siestas (minutos por día)
function reparte(puntos, ahora = Date.now()) {
  const S = puntos.map(p => sesion(p, ahora)).filter(Boolean).sort((x, y) => x.a - y.a), noches = {}, siestas = {};
  const porDia = {};
  S.filter(s => !s.siesta).forEach(s => { (porDia[s.dia] = porDia[s.dia] || []).push(s); });
  for (const [dia, L] of Object.entries(porDia)) {
    // Si te levantas un rato y vuelves a la cama, es la misma noche (huecos de hasta hora y media)
    const grupos = [];
    for (const s of L) {
      const g = grupos[grupos.length - 1];
      if (g && s.a - g.b <= 90 * 60e3) { g.items.push(...s.items); g.b = Math.max(g.b, s.b); } else grupos.push({ b: s.b, items: [...s.items] });
    }
    const N = grupos.map(g => noche(g.items, ahora)).filter(n => n && n.asleep >= 60).sort((x, y) => y.asleep - x.asleep)[0];
    if (N) noches[dia] = N;
  }
  S.filter(s => s.siesta).forEach(s => { const n = noche(s.items, ahora); if (n && n.asleep >= 10) siestas[s.empieza] = (siestas[s.empieza] || 0) + n.asleep; });
  return { noches, siestas };
}

/* ---------- guardar solo lo nuevo ---------- */
const huella = x => crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, 12);
const horaMadrid = ms => Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', hourCycle: 'h23' }).format(ms));

// Devuelve { nuevas } o { nada: true } si aún no toca mirar. avisa() manda un aviso al móvil si el permiso deja de valer
async function syncNoches(user, { clave = process.env.GOOGLE_HEALTH, ahora = Date.now(), avisa = null, google = {} } = {}) {
  const G = { ...GOOGLE, ...google }, ref = user.collection('private').doc('googleSalud');
  if (!clave || !String(clave).trim()) return { nada: true };
  const E = (await ref.get()).data() || {}, h = horaMadrid(ahora), version = huella(clave);
  const cada = h >= 5 && h < 14 ? MANANA : RESTO;
  // Con una clave recién cambiada se mira en el momento
  if (E.clave === version && E.at && ahora - E.at < cada - 60e3) return { nada: true };
  let puntos;
  try {
    puntos = await descarga(secreto(clave), E.clave === version && E.ok ? Math.min(PRIMERA, SIEMPRE + Math.ceil((ahora - E.ok) / 86400e3)) : PRIMERA, ahora, G);
  } catch (e) {
    const tipo = e.tipo || 'google';
    await ref.set({ at: ahora, clave: version, error: tipo }, { merge: true });
    // Un solo aviso cada vez que el permiso se pierde
    if ((tipo === 'permiso' || tipo === 'secreto') && E.error !== tipo && avisa) await avisa();
    throw e;
  }
  const R = reparte(puntos, ahora), hechas = {}, antes = E.hechas || {};
  let nuevas = 0;
  for (const [tipo, col, L] of [['n', 'sleep', R.noches], ['s', 'health', R.siestas]]) for (const [dia, x] of Object.entries(L)) {
    const { at, ...dato } = typeof x === 'object' ? x : { min: x }, k = tipo + dia, m = huella(dato);
    hechas[k] = m;
    if (antes[k] === m) continue;
    const doc = user.collection(col).doc(dia);
    if (tipo === 'n') {
      // Una noche que ya mandó el atajo se respeta: trae además el pulso y la respiración
      const hk = ((await doc.get()).data() || {}).hk;
      if (hk && hk.src !== 'google') continue;
      // mergeFields cambia la noche entera sin tocar la alarma ni la hora de acostarte de ese día
      await doc.set({ hk: x }, { mergeFields: ['hk'] });
    } else await doc.set({ nap: x }, { merge: true });
    nuevas++;
  }
  // Las huellas de hace más de 40 días ya no hacen falta
  const corte = new Date(ahora - 40 * 86400e3).toISOString().slice(0, 10);
  const guarda = Object.fromEntries(Object.entries({ ...antes, ...hechas }).filter(([k]) => k.slice(1) >= corte));
  await ref.set({ at: ahora, ok: ahora, clave: version, error: null, hechas: guarda });
  return { nuevas };
}

module.exports = { syncNoches, reparte, noche, ciclos, secreto };

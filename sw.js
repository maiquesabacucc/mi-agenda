// orbital (antes Mi Agenda): guarda la app en el móvil para que se abra al momento y sin conexión.
// Los datos no pasan por aquí: Firebase los guarda por su cuenta.
// Al cambiar algo de la app, sube el número de VERSION para que los móviles cojan la nueva.
const VERSION = 'v47';
const CACHE = 'mi-agenda-' + VERSION;
const SHELL = ['./', 'index.html', 'firebase-config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png',
  'fonts/figtree-latin.woff2', 'fonts/instrument-sans-latin.woff2', 'privacidad.html'];
// La lista de alimentos y las fotos de «Mi carrera» (grandes) se guardan la primera vez que se usan; aquí solo se pasan de la versión anterior si ya estaban
const CARRY = ['alimentos.json', 'img/montana.webp', 'img/cuerpo0.webp', 'img/cuerpo1.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(async keys => {
      const old = keys.filter(k => k.startsWith('mi-agenda-') && k !== CACHE), c = await caches.open(CACHE);
      // Sin conexión, siguen sirviendo tras actualizar la app
      for (const k of old) for (const f of CARRY) { const hit = await (await caches.open(k)).match(f); if (hit && !(await c.match(f))) await c.put(f, hit); }
      await Promise.all(old.map(k => caches.delete(k)));
    })
    .then(() => self.clients.claim()));
});

// Lo que puede guardarse: la propia app (con sus letras), las librerías de Firebase y el lector de etiquetas
const cacheable = url =>
  url.origin === self.location.origin ||
  (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) ||
  url.hostname === 'cdn.jsdelivr.net';

// Con qué nombre se guarda cada página: la app siempre como index.html (se abra como se abra) y las demás con el suyo.
// Si no, al abrir privacidad.html se guardaba encima de la app y sin conexión salía esa página en vez de orbital
const HOME = new URL('./', self.location).href;
const isApp = url => url.origin + url.pathname === HOME || url.origin + url.pathname === HOME + 'index.html';
const pageKey = url => isApp(url) ? 'index.html' : url.origin + url.pathname;

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!cacheable(url)) return;

  // La página y la configuración: primero la versión nueva; sin conexión, la guardada
  if (req.mode === 'navigate' || (url.origin === self.location.origin && /\/(index\.html|firebase-config\.js)?$/.test(url.pathname))) {
    // «no-cache»: pregunta siempre a GitHub si hay versión nueva (si no, el móvil podía usar la vieja 10 minutos más)
    const key = req.mode === 'navigate' ? pageKey(url) : req;
    e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' })
      .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return res; })
      .catch(async () => await caches.match(key, { ignoreSearch: true })
        // Sin conexión y con una página que nunca se abrió: se vuelve a la app
        || (req.mode === 'navigate' && !isApp(url) ? Response.redirect(HOME) : Response.error())));
    return;
  }

  // Todo lo demás: lo guardado al momento y se actualiza por detrás
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req);
    const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});

// Avisos: llegan desde avisos/enviar.js aunque la app esté cerrada
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'orbital', {
    body: d.body || '', tag: d.tag, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: d.url || './' }
  }));
});

// Al tocar un aviso se abre la app (o se trae al frente si ya estaba abierta)
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : self.clients.openWindow(url);
  }));
});

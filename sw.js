// Offline: responde desde caché al toque y actualiza en segundo plano.
// Recordatorios: GitHub Actions manda un push {kind}, y acá se arma el texto con los datos del celu.
importScripts('logic.js');

const CACHE = 'plata-v12'; // subir junto con APP_VERSION de app.js
const STATE = 'plata-state'; // copia de los datos que guarda app.js para armar los recordatorios
const FILES = ['./', 'index.html', 'app.js', 'logic.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== STATE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

// Archivos de la app: primero internet (así siempre está la última versión), con 3 s de límite por si el roaming
// anda lento; sin conexión, la copia guardada. Lo de otros sitios (fuentes): primero la copia.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const own = new URL(e.request.url).origin === location.origin;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = () => c.match(e.request, { ignoreSearch: true });
    // opaque: archivos del lector de precios (Tesseract) que se bajan de jsDelivr, así anda sin internet
    const net = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; });
    net.catch(() => {});
    if (!own) return (await hit()) || net;
    try {
      return (await Promise.race([net, new Promise(ok => setTimeout(ok, 3000))])) || (await hit()) || await net;
    } catch {
      return (await hit()) || Response.error();
    }
  }));
});

self.addEventListener('push', e => {
  let kind = 'night';
  try { kind = e.data.json().kind || kind; } catch {}
  e.waitUntil((async () => {
    let S = null;
    try { S = await (await (await caches.open(STATE)).match('state.json')).json(); } catch {}
    const [title, body] = reminderText(S, kind, new Date().toLocaleDateString('sv'));
    await self.registration.showNotification(title, { body, icon: 'icon-192.png', badge: 'icon-192.png', tag: kind });
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(ws => ws[0] ? ws[0].focus() : clients.openWindow('./')));
});

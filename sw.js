// Offline: responde desde caché al toque y actualiza en segundo plano.
// Recordatorios: GitHub Actions manda un push {kind}, y acá se arma el texto con los datos del celu.
importScripts('logic.js');

const CACHE = 'plata-v7';
const STATE = 'plata-state'; // copia de los datos que guarda app.js para armar los recordatorios
const FILES = ['./', 'index.html', 'app.js', 'logic.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== STATE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    // opaque: scripts del lector de tickets que el worker de Tesseract baja de jsDelivr, así anda sin internet
    const net = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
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

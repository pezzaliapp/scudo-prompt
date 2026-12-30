/* Cambia VERSION a ogni pubblicazione. */
const PREFIX = 'scudo-prompt-', VERSION = PREFIX + '1.0.0';
const FILES = ['./', 'index.html', 'css/style.css', 'js/engine.js', 'js/app.js', 'manifest.webmanifest', 'fonts/archivo.woff2', 'fonts/plex-mono-400.woff2', 'fonts/plex-mono-600.woff2', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// Sullo stesso dominio vivono altre app: si toccano solo le cache di Scudo Prompt.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PREFIX) && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))));
});

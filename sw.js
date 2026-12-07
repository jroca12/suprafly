// SupraFly Agro - Service Worker
// Estrategia:
//  - HTML / JS / CSS / manifest: primero la red (network-first). Si hay conexión,
//    siempre se usa la última versión publicada y se actualiza la caché; si no hay
//    conexión, se usa la copia guardada. Así cada deploy le llega a todos sin
//    tener que acordarse de cambiar CACHE_NAME.
//  - Fuentes e imágenes: primero la caché (cache-first), porque casi no cambian.
// Las calculadoras y datos viven en IndexedDB, nunca dependen de red (sección 10 del brief).

const CACHE_NAME = 'suprafly-v4';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './fonts/BarlowCondensed-700.woff2',
  './fonts/BarlowCondensed-800.woff2',
  './fonts/Inter-400.woff2',
  './fonts/Inter-600.woff2',
  './fonts/Inter-700.woff2',
  './js/vendor/pdf-lib.min.js',
  './js/logo-base64.js',
  './js/db.js',
  './js/calculo.js',
  './js/app.js',
  './js/router.js',
  './js/components.js',
  './js/pdf-export.js',
  './assets/icon-72.png',
  './assets/icon-96.png',
  './assets/icon-128.png',
  './assets/icon-144.png',
  './assets/icon-152.png',
  './assets/icon-192.png',
  './assets/icon-384.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/logo.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // cache: 'reload' evita que el precache tome copias viejas de la caché HTTP del navegador
      .then((cache) => cache.addAll(ASSETS_TO_CACHE.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

function esCodigoDeLaApp(request) {
  if (request.mode === 'navigate') return true;
  const url = new URL(request.url);
  return /\.(html|js|css|json)$/.test(url.pathname) || url.pathname.endsWith('/');
}

function guardarEnCache(request, response) {
  if (response && response.status === 200 && response.type === 'basic') {
    const responseClone = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  // Solo manejamos archivos propios; Supabase, Mercado Pago, etc. van directo a la red.
  if (new URL(request.url).origin !== self.location.origin) return;

  if (esCodigoDeLaApp(request)) {
    // Network-first: versión más nueva si hay conexión, caché si no.
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => guardarEnCache(request, response))
        .catch(() =>
          caches.match(request).then((cached) =>
            cached || (request.mode === 'navigate' ? caches.match('./index.html') : undefined)
          )
        )
    );
    return;
  }

  // Cache-first para fuentes e imágenes.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => guardarEnCache(request, response));
    })
  );
});

// Service worker for Awesome Psychology (GitHub Pages static export).
//
// Cache strategy:
// - `/_next/static/*` assets are content-hashed and immutable → cache-first.
// - Everything else (HTML navigations, data files, images) → network-first,
//   so a new deploy is visible on the next visit; cache is only an offline
//   fallback.
//
// Bump CACHE_NAME when the caching rules change — activation clears old caches.

const CACHE_NAME = 'awesome-psychology-v1';

const BASE_PATH = new URL(self.registration.scope).pathname.replace(/\/$/, '');

const isBuildAsset = (pathname) =>
  pathname.startsWith(`${BASE_PATH}/_next/static/`) ||
  pathname.startsWith('/_next/static/');

const cachePut = (request, response) => {
  if (!response.ok) return;
  const clone = response.clone();
  caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
};

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (isBuildAsset(url.pathname)) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            cachePut(request, response);
            return response;
          })
      )
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        cachePut(request, response);
        return response;
      })
      .catch(() => caches.match(request))
  );
});

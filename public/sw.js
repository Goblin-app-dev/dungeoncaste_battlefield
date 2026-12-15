/* Offline support for the built app: cache the shell, then serve cached
   responses while quietly refreshing them. */
const VERSION = 'v139';
const SHELL_CACHE = `watchtower-shell-${VERSION}`;
const RUNTIME_CACHE = `watchtower-runtime-${VERSION}`;

/* The build step swaps this for the list of emitted files. */
const PRECACHE = self.__PRECACHE__ || [];

// The built list names index.html too, and addAll refuses a list with a repeat in it.
const SHELL = [...new Set(['/', '/index.html', ...PRECACHE])];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== SHELL_CACHE && key !== RUNTIME_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cachedShell =
          (await caches.match(request)) ?? (await caches.match('/index.html'));
        try {
          const response = await fetch(request);
          if (response.ok) {
            const copy = response.clone();
            void caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
            return response;
          }
          // A proxy or offline error page is worse than the cached shell.
          return cachedShell ?? response;
        } catch {
          return cachedShell ?? Response.error();
        }
      })(),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached || Response.error());
      return cached || network;
    }),
  );
});

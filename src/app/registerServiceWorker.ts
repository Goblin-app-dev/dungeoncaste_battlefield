/**
 * The service worker only runs against the built app: in dev it would serve
 * stale bundles and confuse hot reloading.
 */
export function registerServiceWorker(): void {
  if (!import.meta.env.PROD) return;
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Offline support is a bonus; the game works without it.
    });
  });
}

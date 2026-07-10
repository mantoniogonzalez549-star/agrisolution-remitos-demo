// Service worker mínimo — solo para que la PWA sea instalable.
// No intercepta ninguna petición (todo va directo a la red).
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

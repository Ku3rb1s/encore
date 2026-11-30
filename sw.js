// Alter Service Worker von /encore/ (Spiel heißt jetzt Back to Back unter /back-to-back/): sich selbst abmelden,
// offene Seiten neu laden – dann greift die Weiterleitung in index.html.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));

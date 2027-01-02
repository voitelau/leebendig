/* Hält das Grundgerüst der App offline bereit. Die 3D-Daten verwaltet die App selbst (trainer/quelle/asset.ts).
   Version und Dateiliste setzt werkzeuge/bauen.py ein. */
const V = 'f9a056ad', NAME = 'training-app-' + V, DATEIEN = ['./', 'manifest.webmanifest', 'beton.webp', 'karte-training.webp', 'karte-woche.webp', 'karte-geschafft.webp', 'karte-ruhe.webp', 'karte-bestwert.webp', 'schrift/onest.woff2', 'schrift/LICENSE-onest.txt', 'trainer/katalog.js', 'trainer/keypoints.js', 'trainer/anleitungen.js', 'trainer/namen.js', 'trainer/hinweise.js', 'trainer/buehne.js', 'trainer/karte-male.webp', 'trainer/karte-female.webp', 'trainer/muskeln-male.webp', 'trainer/muskeln-female.webp', 'trainer/pakete/index.json', 'trainer/LICENSE-talktofit.txt', 'trainer/LICENSE-gym3d.txt', 'trainer/LICENSE-three.txt', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png']
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(DATEIEN.map(u => new Request(u, { cache: 'reload' }))))))
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(l => Promise.all(l.filter(n => n.startsWith('training-app-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())))
self.addEventListener('message', e => { if (e.data === 'jetzt') self.skipWaiting() })
self.addEventListener('fetch', e => {
  const r = e.request
  if (r.method !== 'GET' || r.headers.has('range') || !r.url.startsWith(self.registration.scope)) return
  e.respondWith(caches.open(NAME).then(c => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })).then(x => x || fetch(r)))
})

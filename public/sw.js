/*
 * SERVICE WORKER : petit programme qui tourne en arrière-plan dans le navigateur.
 * Il garde une copie des fichiers de l'app pour qu'elle s'ouvre même sans réseau.
 * - Page (HTML) : on essaie d'abord le réseau (pour avoir la dernière version),
 *   et si on est hors ligne, on prend la copie gardée.
 * - Autres fichiers (JS, CSS, icônes) : leur nom change à chaque nouvelle version,
 *   donc une copie gardée est toujours bonne : on la sert directement.
 * Changer VERSION efface les anciennes copies.
 */
const VERSION = 'cap-elec-v1'

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(['./'])).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((rep) => {
          const copie = rep.clone()
          caches.open(VERSION).then((c) => c.put('./', copie))
          return rep
        })
        .catch(() => caches.match('./')),
    )
    return
  }

  e.respondWith(
    caches.match(req).then(
      (gardee) =>
        gardee ||
        fetch(req).then((rep) => {
          if (rep.ok) {
            const copie = rep.clone()
            caches.open(VERSION).then((c) => c.put(req, copie))
          }
          return rep
        }),
    ),
  )
})

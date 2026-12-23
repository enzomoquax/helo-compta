// Service worker : garde une copie de l'app sur le téléphone pour qu'elle s'ouvre sans Internet.
// Il ne touche jamais aux données de l'utilisateur, seulement aux fichiers de l'app.

// « dev » est remplacé par le numéro du commit à la mise en ligne (.github/workflows/site.yml).
const VERSION = 'dev';
// Les sites d'un même compte GitHub partagent leur stockage : ce préfixe évite d'effacer celui d'un autre.
const PREFIXE = 'helo-compta-';
const CACHE = PREFIXE + VERSION;

// Tout nouveau fichier de app/ doit être ajouté ici (un test le vérifie).
const FICHIERS = [
  './',
  'manifest.webmanifest',
  'css/style.css',
  'js/main.js',
  'js/navigation.js',
  'js/hors-ligne.js',
  'icones/icone-180.png',
  'icones/icone-192.png',
  'icones/icone-512.png',
];

self.addEventListener('install', (evenement) => {
  evenement.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // « reload » ignore le cache du navigateur, pour ne pas mélanger deux versions.
    await cache.addAll(FICHIERS.map((fichier) => new Request(fichier, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', (evenement) => {
  evenement.waitUntil((async () => {
    const noms = await caches.keys();
    await Promise.all(noms
      .filter((nom) => nom.startsWith(PREFIXE) && nom !== CACHE)
      .map((nom) => caches.delete(nom)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (evenement) => {
  if (evenement.data === 'activer') self.skipWaiting();
});

self.addEventListener('fetch', (evenement) => {
  const { request } = evenement;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  evenement.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const copie = await cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true });
    return copie ?? fetch(request);
  })());
});

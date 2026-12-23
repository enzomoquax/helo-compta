const PRET = 'L’app fonctionne aussi sans Internet.';
const INDISPONIBLE = 'Le mode hors ligne n’est pas disponible ici.';

/** En développement, la copie hors ligne masquerait les changements : on l'active avec « ?sw ». */
export function doitActiverHorsLigne({ hostname, search }) {
  const enLocal = hostname === 'localhost' || hostname === '127.0.0.1';
  return !enLocal || new URLSearchParams(search).has('sw');
}

export async function demarrerHorsLigne({ surEtat, surMiseAJour }) {
  if (!('serviceWorker' in navigator) || !doitActiverHorsLigne(location)) {
    surEtat(INDISPONIBLE);
    return;
  }

  try {
    const inscription = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });

    const signaler = (worker) => surMiseAJour(() => {
      navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
      worker.postMessage('activer');
    });

    // Une version « en attente » n'est une mise à jour que si une autre est déjà en service.
    const enAttente = () => {
      if (inscription.waiting && inscription.active) signaler(inscription.waiting);
    };
    enAttente();
    inscription.addEventListener('updatefound', () => {
      inscription.installing?.addEventListener('statechange', enAttente);
    });

    // Une app installée peut rester ouverte des jours : on revérifie quand elle revient à l'écran.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') inscription.update().catch(() => {});
    });

    await navigator.serviceWorker.ready;
    surEtat(PRET);
  } catch (erreur) {
    console.error('Mode hors ligne indisponible', erreur);
    surEtat(INDISPONIBLE);
  }
}

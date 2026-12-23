export const ECRANS = ['accueil', 'historique', 'bilan', 'reglages'];

/** Traduit la fin de l'adresse (« #bilan ») en nom d'écran. Une adresse inconnue mène à l'accueil. */
export function ecranDepuisAdresse(hash) {
  const nom = hash.replace(/^#/, '');
  return ECRANS.includes(nom) ? nom : 'accueil';
}

export function demarrerNavigation() {
  function afficher({ deplacerFocus }) {
    const actif = ecranDepuisAdresse(location.hash);

    for (const section of document.querySelectorAll('[data-ecran]')) {
      section.hidden = section.dataset.ecran !== actif;
    }
    for (const lien of document.querySelectorAll('[data-onglet]')) {
      if (lien.dataset.onglet === actif) lien.setAttribute('aria-current', 'page');
      else lien.removeAttribute('aria-current');
    }

    const titre = document.querySelector(`[data-ecran="${actif}"] h1`);
    document.title = `${titre.textContent} · HELO`;
    window.scrollTo(0, 0);
    // VoiceOver annonce ainsi le nouvel écran.
    if (deplacerFocus) titre.focus({ preventScroll: true });
  }

  window.addEventListener('hashchange', () => afficher({ deplacerFocus: true }));
  afficher({ deplacerFocus: false });
}

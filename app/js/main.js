import { demarrerNavigation } from './navigation.js';
import { demarrerHorsLigne } from './hors-ligne.js';

const element = (id) => document.getElementById(id);

demarrerNavigation();

element('bouton-ajouter').addEventListener('click', () => element('feuille-ajout').showModal());

const installee = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
element('aide-installation').hidden = installee;

demarrerHorsLigne({
  surEtat: (texte) => { element('etat-hors-ligne').textContent = texte; },
  surMiseAJour: (appliquer) => {
    element('bouton-mise-a-jour').onclick = appliquer;
    element('mise-a-jour').hidden = false;
  },
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { ecranDepuisAdresse } from '../app/js/navigation.js';
import { doitActiverHorsLigne } from '../app/js/hors-ligne.js';

test('une adresse connue ouvre le bon écran', () => {
  assert.equal(ecranDepuisAdresse('#bilan'), 'bilan');
});

test('une adresse vide ou inconnue ouvre l’accueil', () => {
  assert.equal(ecranDepuisAdresse(''), 'accueil');
  assert.equal(ecranDepuisAdresse('#nimporte-quoi'), 'accueil');
});

test('le mode hors ligne est actif en ligne, et sur demande en local', () => {
  assert.equal(doitActiverHorsLigne({ hostname: 'exemple.github.io', search: '' }), true);
  assert.equal(doitActiverHorsLigne({ hostname: 'localhost', search: '' }), false);
  assert.equal(doitActiverHorsLigne({ hostname: 'localhost', search: '?sw' }), true);
});

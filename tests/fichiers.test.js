import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';

const APP = new URL('../app/', import.meta.url);
const lire = (chemin) => readFileSync(new URL(chemin, APP), 'utf8');
const fichiers = readdirSync(APP, { recursive: true })
  .map((chemin) => chemin.replaceAll('\\', '/'))
  .filter((chemin) => statSync(new URL(chemin, APP)).isFile() && !chemin.endsWith('.DS_Store'));

test('la copie hors ligne contient tous les fichiers de l’app', () => {
  const liste = lire('sw.js').match(/const FICHIERS = \[([\s\S]*?)\]/)[1];
  const copies = [...liste.matchAll(/'([^']+)'/g)].map((trouve) => trouve[1]);
  // index.html est gardé sous le nom « ./ » ; sw.js est géré par le navigateur.
  const attendus = fichiers.filter((f) => f !== 'sw.js').map((f) => (f === 'index.html' ? './' : f));
  assert.deepEqual(copies.toSorted(), attendus.toSorted());
});

test('la mise en ligne peut inscrire le numéro de version', () => {
  assert.equal(lire('sw.js').split("const VERSION = 'dev';").length, 2);
});

test('l’app ne contient aucune adresse externe', () => {
  for (const fichier of fichiers.filter((f) => /\.(html|css|js|webmanifest)$/.test(f))) {
    assert.doesNotMatch(lire(fichier), /https?:\/\//, fichier);
  }
});

test('les icônes du manifeste existent', () => {
  for (const icone of JSON.parse(lire('manifest.webmanifest')).icons) {
    assert.ok(fichiers.includes(icone.src), icone.src);
  }
});

# HELO

Une app pour suivre ses comptes du quotidien, à installer sur l'écran d'accueil de l'iPhone. Elle marche sans Internet, et les données restent sur le téléphone.

## Lancer l'app sur son ordinateur

Il faut Python 3 et Node.js 22 ou plus. Il n'y a rien d'autre à installer.

```sh
npm start   # puis ouvrir http://localhost:8000
npm test    # lance les tests
```

Sur l'ordinateur, le mode hors ligne est coupé pour toujours voir la dernière version du code. Pour l'essayer : http://localhost:8000/?sw

## Mise en ligne

Chaque changement fusionné dans `main` est testé, puis publié sur GitHub Pages par `.github/workflows/site.yml`.

## Où se trouve quoi

- `app/` : l'app, seule partie publiée
- `tests/` : les tests automatiques
- `CLAUDE.md` : les règles du projet

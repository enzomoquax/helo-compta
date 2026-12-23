# HELO : règles du projet

App web installable (PWA) de comptes personnels, pour iPhone. Elle part des habitudes d'une première utilisatrice, mais doit convenir à tout le monde : rien de personnel en dur, les habitudes se règlent dans l'app.

## À ne jamais faire

- Mettre une donnée personnelle, une capture de notes ou un vrai montant dans le dépôt : il est public. Les tests utilisent des données fictives.
- Ajouter une dépendance externe (bibliothèque, police, service, script distant) sans l'accord d'enzo.
- Envoyer des données hors du téléphone : pas de compte, de serveur ni de suivi. La règle CSP de `app/index.html` bloque les autres sites, ne pas l'assouplir.
- Coder ce qui est hors V1 : fiches de paie, connexion bancaire, IA, widgets, synchro, partage.

## Commandes

- `npm test` : tests (Node 22+, sans dépendance)
- `npm start` : app sur http://localhost:8000 ; ajouter `?sw` pour activer le mode hors ligne

## Code

- HTML, CSS et JavaScript simples, en modules. Noms, commentaires et textes en français.
- `app/` est la seule partie publiée. Les chemins sont relatifs, car le site vit dans un sous-dossier.
- Tout nouveau fichier de `app/` s'ajoute à `FICHIERS` dans `app/sw.js`.
- Séparer trois choses : les calculs (fonctions pures, sans page ni stockage), le stockage (un seul module, remplaçable un jour par un serveur) et l'affichage.
- Chaque calcul et chaque récurrence a ses tests.

## Données

- Montants en centimes entiers, jamais en nombres à virgule. Dates en texte `AAAA-MM-JJ`, sans heure ni fuseau.
- Les totaux et les mois ne sont jamais enregistrés, toujours recalculés.
- Types d'opération : dépense, revenu, remboursement (fait baisser sa catégorie de dépense), épargne (n'est pas une dépense).
- Chaque opération garde son origine et un identifiant externe facultatif, pour de futures suggestions bancaires à valider.
- La sauvegarde porte un numéro de version et son format est documenté, pour une future app native.
- Les sites d'un même compte GitHub partagent leur stockage : préfixer les noms de caches et de bases par `helo-compta`.

## Règles de calcul

- Le mois commence le 1er (par défaut) ou le jour de la paie, et porte le nom du mois où il commence. Si ce jour n'existe pas, prendre le dernier jour du mois.
- Reste du mois = revenus − dépenses + remboursements − épargne mise de côté, plus le report si l'option est activée (désactivée par défaut).
- Plafond = revenus du mois, paie attendue comprise, + report − objectif d'épargne. Alerte orange à 80 % du plafond (réglable), rouge au-delà de 100 %, charges à venir comprises.

## Interface

- Style iOS, utilisable à une main, bouton + toujours accessible, zones tactiles d'au moins 44 px.
- Mode sombre, taille de texte dynamique (tailles en `rem`) et VoiceOver sur chaque écran.
- Aucun jargon comptable. Tutoiement. Les écrans vides expliquent quoi faire.

## Méthode

Avancer étape par étape. À chaque étape : lancer les tests, faire un commit, et dire à enzo quoi vérifier sur l'iPhone. Il apprend : expliquer simplement, en français.

1. Fondations
2. Calculs
3. Saisie, accueil et historique (avec montant par jour et favoris)
4. Sauvegarde : export, réimport, CSV, mot de passe facultatif
5. Catégories et questionnaire de départ
6. Récurrences et paiements en plusieurs fois
7. Budgets, épargne et bilan
8. Finitions : Face ID, accessibilité, essai d'une semaine

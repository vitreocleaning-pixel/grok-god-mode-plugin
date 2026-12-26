# GROK GOD MODE

Plugin open source pour Grok Build et Cursor.

Il donne à l'agent une méthode de travail : sept phases, budget 0 €, statuts honnêtes, vérification réelle avant de déclarer un résultat.

Licence : MIT.

## Contenu

- `rules/grok-god-mode.mdc` — règle toujours active.
- `skills/grok-god-mode/` — méthode principale.
- `skills/mission-sept-phases/` — déroulé d'une mission.
- `skills/budget-zero/` — contrainte de budget.
- `skills/statut-honnete/` — statuts de suivi.

Ce plugin ne contient aucune mémoire privée, aucun jeton et aucun mot de passe.

## Installation locale

Copier ce dossier dans le répertoire des plugins locaux de Cursor ou Grok Build, puis ouvrir une nouvelle session.

Exemple Windows :

```powershell
Copy-Item -Recurse . "$env:USERPROFILE\.cursor\plugins\local\grok-god-mode"
```

## Vérifier le plugin

```bash
node scripts/validate-plugin.mjs
```

## Limite

La présence du plugin ne rend pas un outil opérationnel. Chaque capacité doit encore être testée.

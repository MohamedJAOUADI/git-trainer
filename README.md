# Git Trainer

Git Trainer est une application web pedagogique pour apprendre et memoriser les commandes Git par la pratique.

Le projet est volontairement construit en HTML, CSS et JavaScript pur, sans framework ni outil de build. Il peut donc etre lance directement avec Live Server dans VS Code.

## Fonctionnalites

- Consultation d'une fiche Markdown de revision Git.
- Recherche par mot-cle dans la fiche.
- Filtrage par theme : initialisation, statut, staging, commit, branches, remote, conflits, etc.
- Jeu principal : ecrire la bonne commande Git selon une situation concrete.
- Correction pedagogique avec explication, contexte et erreur conceptuelle a eviter.
- Validation souple des reponses : espaces inutiles, variantes valides, commandes equivalentes.
- Systeme de niveaux progressifs.
- Mode defi avec questions melangees.
- Exercice de classement des commandes par categorie.
- Mini-jeu pour remettre les etapes Git dans le bon ordre.
- Cartes de concepts pour comprendre le vocabulaire Git.
- Revision des erreurs avec sauvegarde dans `localStorage`.

## Technologies

- HTML5
- CSS3
- JavaScript pur
- Markdown charge avec `fetch()`
- `localStorage` pour memoriser les erreurs

## Structure

```text
.
|-- index.html
|-- style.css
|-- app.js
|-- commands-data.js
|-- fiche-commandes-git.md
|-- screenshots/
|   |-- home.png
|   |-- trainer.png
|   `-- reference.png
|-- README.md
|-- LICENSE
|-- .gitignore
`-- .editorconfig
```

## Lancer le projet

1. Ouvrir le dossier du projet dans VS Code.
2. Installer l'extension Live Server si necessaire.
3. Ouvrir `index.html`.
4. Faire un clic droit puis choisir `Open with Live Server`.
5. Utiliser l'application depuis une URL locale comme :

```text
http://127.0.0.1:5500/index.html
```

Il ne faut pas ouvrir `index.html` directement avec une URL `file:///`, car le chargement du fichier Markdown avec `fetch("fiche-commandes-git.md")` risque d'etre bloque par le navigateur.

## Apercu

### Accueil

![Page d'accueil de Git Trainer](screenshots/home.png)

### Entrainement

![Mode entrainement avec correction](screenshots/trainer.png)

### Fiche de reference

![Fiche de reference Git](screenshots/reference.png)

## Objectif pedagogique

L'application ne se limite pas a afficher des commandes. Elle aide a comprendre :

- quelle commande utiliser selon une situation ;
- pourquoi cette commande est adaptee ;
- quelle confusion eviter ;
- comment progresser par niveaux ;
- comment retravailler ses erreurs.

## Licence

Ce projet est distribue sous licence MIT. Voir le fichier `LICENSE`.

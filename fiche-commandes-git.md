# Git Trainer - Fiche de revision

Cette fiche sert de reference de cours pour l'application. Elle resume les commandes Git les plus utiles, leur role et le moment ou les utiliser.

## Initialisation

### `git init`

Initialise un depot Git local dans le dossier courant.

- Usage : `git init`
- Quand l'utiliser : au debut d'un projet local qui n'est pas encore suivi par Git.
- A retenir : cette commande cree le dossier cache `.git`.

### `git clone URL`

Copie sur ta machine un depot distant qui existe deja.

- Usage : `git clone https://github.com/utilisateur/projet.git`
- Quand l'utiliser : quand le projet existe deja sur GitHub ou un autre serveur Git.
- A retenir : `clone` configure souvent automatiquement le remote `origin`.

### `git config --global user.name "Ton Nom"`

Configure le nom d'auteur utilise dans tes commits.

- Usage : `git config --global user.name "Ton Nom"`
- Quand l'utiliser : lors de la premiere configuration Git sur une machine.
- A retenir : `--global` applique la configuration a tous tes projets.

## Statut

### `git status`

Affiche l'etat actuel du depot.

- Usage : `git status`
- Quand l'utiliser : avant un `add`, un `commit`, un `pull`, un `merge` ou un `push`.
- A retenir : c'est la commande de verification la plus importante.

### `git diff`

Montre les changements non staged.

- Usage : `git diff`
- Quand l'utiliser : avant `git add`, pour relire tes modifications.
- A retenir : cette commande ne modifie rien.

### `git diff --staged`

Montre les changements deja places dans la zone de staging.

- Usage : `git diff --staged`
- Alternative : `git diff --cached`
- Quand l'utiliser : avant de faire un commit.

## Staging

### `git add .`

Ajoute tous les changements du dossier courant dans la zone de staging.

- Usage : `git add .`
- Quand l'utiliser : quand tu veux preparer un lot complet de changements.
- A retenir : staging ne veut pas dire sauvegarde definitive.

### `git add fichier.txt`

Ajoute un fichier precis dans la zone de staging.

- Usage : `git add fichier.txt`
- Quand l'utiliser : quand tu veux faire un commit plus propre et plus cible.
- A retenir : tu peux ajouter plusieurs fichiers un par un.

### `git restore --staged fichier.txt`

Retire un fichier du staging sans perdre les modifications.

- Usage : `git restore --staged fichier.txt`
- Quand l'utiliser : si tu as ajoute un fichier par erreur.
- A retenir : le fichier reste modifie dans ton dossier de travail.

## Commit

### `git commit -m "message"`

Cree un commit avec les fichiers staged.

- Usage : `git commit -m "Ajoute la page d'accueil"`
- Quand l'utiliser : apres `git add`, quand ton changement forme une etape claire.
- A retenir : un commit est local tant que tu n'as pas fait `git push`.

### `git log --oneline`

Affiche l'historique de facon compacte.

- Usage : `git log --oneline`
- Quand l'utiliser : pour retrouver les derniers commits.
- A retenir : chaque commit possede un identifiant.

### `git log --graph --oneline --all`

Affiche l'historique avec une vue des branches.

- Usage : `git log --graph --oneline --all`
- Quand l'utiliser : pour comprendre une divergence ou un merge.
- A retenir : l'ordre des options peut varier.

## Branches

### `git branch`

Liste les branches locales.

- Usage : `git branch`
- Quand l'utiliser : pour voir les branches disponibles.
- A retenir : l'etoile indique la branche active.

### `git branch nom-branche`

Cree une branche sans changer de branche.

- Usage : `git branch test`
- Quand l'utiliser : pour preparer une ligne de travail.
- A retenir : pour creer et basculer directement, utilise `git switch -c`.

### `git switch nom-branche`

Change de branche.

- Usage : `git switch main`
- Alternative : `git checkout main`
- Quand l'utiliser : pour travailler sur une branche precise.

### `git switch -c nom-branche`

Cree une nouvelle branche et bascule dessus.

- Usage : `git switch -c feature`
- Alternative : `git checkout -b feature`
- Quand l'utiliser : au debut d'une nouvelle fonctionnalite.

### `git branch -d nom-branche`

Supprime une branche locale deja fusionnee.

- Usage : `git branch -d test`
- Quand l'utiliser : apres une fusion terminee.
- A retenir : `-D` force la suppression, donc a utiliser avec prudence.

### `git branch -M main`

Renomme la branche courante en `main`.

- Usage : `git branch -M main`
- Quand l'utiliser : souvent avant le premier push vers GitHub.
- A retenir : cela ne cree pas de depot distant.

### Passer de `master` a `main`

`master` et `main` sont simplement des noms de branches. Aujourd'hui, `main` est souvent utilise comme branche principale moderne.

Etapes correctes :

1. Verifier la branche actuelle :

`git branch`

2. Renommer la branche locale actuelle en `main` :

`git branch -M main`

3. Envoyer `main` vers GitHub :

`git push -u origin main`

4. Aller dans GitHub :

Repository -> Settings -> Branches -> Default branch

5. Choisir `main` comme branche par defaut.

6. Supprimer l'ancienne branche distante `master` :

`git push origin --delete master`

Resume a retenir :

- `git branch -M main` = renommer la branche locale actuelle en main.
- `git push -u origin main` = envoyer main vers GitHub pour la premiere fois.
- GitHub -> Settings -> Branches -> Default branch -> main = rendre main branche principale cote GitHub.
- `git push origin --delete master` = supprimer master sur GitHub.

Phrase importante :

Git agit en local. GitHub gere le depot distant. Certaines actions, comme changer la branche par defaut, se font dans l'interface GitHub.

Erreur frequente :

Si GitHub affiche `! [remote rejected] master (refusing to delete the current branch: refs/heads/master)`, cela signifie que `master` est encore la branche par defaut sur GitHub. GitHub refuse de supprimer la branche principale actuelle. La solution est de definir `main` comme branche par defaut avant de supprimer `master`.

## Merge

### `git merge nom-branche`

Fusionne une branche dans la branche actuelle.

- Usage : `git merge test`
- Quand l'utiliser : quand tu es sur la branche qui doit recevoir les changements.
- A retenir : le merge agit toujours sur la branche ou tu te trouves.

### `git merge origin/main`

Integre dans ta branche actuelle les changements recuperes depuis le remote.

- Usage : `git merge origin/main`
- Quand l'utiliser : apres `git fetch origin`, dans une synchronisation controlee.
- A retenir : `fetch` recupere, `merge` integre.

## Remote

### `git remote -v`

Affiche les depots distants connectes.

- Usage : `git remote -v`
- Quand l'utiliser : pour verifier que ton depot pointe vers le bon GitHub.
- A retenir : `origin` est souvent le nom du depot distant principal.

### `git remote add origin URL`

Ajoute un depot distant nomme `origin`.

- Usage : `git remote add origin https://github.com/utilisateur/projet.git`
- Quand l'utiliser : avant le premier push d'un projet local vers GitHub.
- A retenir : cette commande connecte le remote mais n'envoie pas encore le code.

### `git remote set-url origin URL`

Remplace l'URL d'un remote existant.

- Usage : `git remote set-url origin https://github.com/utilisateur/nouveau-projet.git`
- Quand l'utiliser : si `origin` pointe vers le mauvais depot.
- A retenir : ne fais pas `remote add origin` si `origin` existe deja.

### `git remote remove origin`

Supprime le lien distant local nomme `origin`.

- Usage : `git remote remove origin`
- Alternative : `git remote rm origin`
- A retenir : cela ne supprime pas le depot sur GitHub.

## Push / Pull / Fetch

### `git push -u origin main`

Envoie la branche locale `main` vers GitHub pour la premiere fois.

- Usage : `git push -u origin main`
- Quand l'utiliser : au premier push d'une branche.
- A retenir : `-u` memorise le lien entre la branche locale et la branche distante.

### `git push`

Envoie les commits locaux vers la branche distante associee.

- Usage : `git push`
- Quand l'utiliser : apres des commits, si l'upstream est deja configure.
- A retenir : `push` envoie ; il ne recupere pas.

### `git fetch origin`

Recupere les informations distantes sans modifier ta branche locale.

- Usage : `git fetch origin`
- Quand l'utiliser : quand tu veux observer les changements avant de les integrer.
- A retenir : c'est plus prudent que `pull`.

### `git pull origin main`

Recupere puis integre directement les changements de `origin/main`.

- Usage : `git pull origin main`
- Quand l'utiliser : quand tu veux synchroniser directement ta branche avec GitHub.
- A retenir : `pull` correspond souvent a `fetch` + integration.

### `git pull --rebase origin main`

Recupere les changements distants puis rejoue tes commits locaux par-dessus.

- Usage : `git pull --rebase origin main`
- Quand l'utiliser : si l'equipe veut un historique lineaire.
- A retenir : le rebase modifie l'organisation locale des commits.

## Annulation / restauration

### `git restore fichier.txt`

Annule les modifications locales non staged d'un fichier.

- Usage : `git restore fichier.txt`
- Quand l'utiliser : quand tu veux abandonner un changement local.
- Attention : le travail non sauvegarde dans ce fichier est perdu.

### `git reset --soft HEAD~1`

Annule le dernier commit tout en gardant les changements staged.

- Usage : `git reset --soft HEAD~1`
- Quand l'utiliser : pour refaire un commit avec un meilleur message ou un oubli.
- A retenir : a eviter sur un commit deja partage sans comprendre les consequences.

### `git reset --hard HEAD~1`

Annule le dernier commit et perd les changements associes.

- Usage : `git reset --hard HEAD~1`
- Quand l'utiliser : seulement si tu es certain de vouloir supprimer ce travail.
- Attention : commande destructive.

### `git stash`

Met les modifications de cote temporairement.

- Usage : `git stash`
- Quand l'utiliser : avant de changer de branche ou de faire un pull urgent.
- A retenir : le stash n'est pas un commit.

### `git stash pop`

Reapplique le dernier stash et le retire de la pile.

- Usage : `git stash pop`
- Quand l'utiliser : quand tu veux reprendre le travail mis de cote.
- A retenir : `git stash apply` reapplique sans retirer de la pile.

## Conflits

### Reconnaitre un conflit

Un conflit arrive quand Git ne sait pas fusionner automatiquement deux modifications.

- Commande utile : `git status`
- Marques dans le fichier : `<<<<<<<`, `=======`, `>>>>>>>`
- Etapes : corriger le fichier, supprimer les marqueurs, faire `git add fichier.txt`, puis terminer le commit ou le merge.

### `git merge --abort`

Annule un merge en cours.

- Usage : `git merge --abort`
- Quand l'utiliser : si tu ne veux pas resoudre les conflits maintenant.
- A retenir : c'est plus cible que `git reset --hard`.

## VS Code / Git Bash

### `code .`

Ouvre le dossier courant dans VS Code.

- Usage : `code .`
- Quand l'utiliser : depuis Git Bash ou un terminal.
- A retenir : le point represente le dossier courant.

### `code -r .`

Ouvre le dossier courant dans la meme fenetre VS Code.

- Usage : `code -r .`
- Quand l'utiliser : si tu veux reutiliser la fenetre deja ouverte.
- A retenir : si `code` n'est pas reconnu, il faut installer la commande depuis VS Code.

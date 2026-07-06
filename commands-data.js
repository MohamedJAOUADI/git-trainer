window.GIT_TRAINER_DATA = {
  themes: [
    "Initialisation",
    "Statut",
    "Staging",
    "Commit",
    "Branches",
    "Merge",
    "Remote",
    "Push / Pull / Fetch",
    "Annulation / restauration",
    "Conflits",
    "VS Code / Git Bash"
  ],

  levels: [
    { id: 1, title: "Niveau 1", description: "Commandes de base" },
    { id: 2, title: "Niveau 2", description: "Branches" },
    { id: 3, title: "Niveau 3", description: "GitHub et remote" },
    { id: 4, title: "Niveau 4", description: "Situations reelles" }
  ],

  encouragements: [
    "Bien joue, tu construis les bons reflexes.",
    "Bonne logique : tu relies l'action a la commande.",
    "C'est exactement le geste Git attendu.",
    "Solide. Cette commande te servira souvent.",
    "Tu avances proprement, continue."
  ],

  questions: [
    {
      id: 1,
      level: 1,
      category: "Initialisation",
      task: "Tu crees un nouveau dossier de projet et tu veux commencer a le suivre avec Git. Quelle commande utilises-tu ?",
      expectedAnswers: ["git init"],
      hint: "Cette commande cree le dossier cache .git.",
      explanation: "git init initialise un depot Git local dans le dossier courant.",
      context: "A utiliser une seule fois au debut d'un projet local qui n'est pas encore suivi par Git.",
      concept: "Depot local",
      mistakeTip: "Ne confonds pas initialiser un depot local et cloner un depot deja existant."
    },
    {
      id: 2,
      level: 1,
      category: "Statut",
      task: "Tu veux verifier l'etat actuel de ton projet Git. Quelle commande utilises-tu ?",
      expectedAnswers: ["git status"],
      hint: "Cette commande montre les fichiers modifies, staged ou non suivis.",
      explanation: "git status permet de voir l'etat du depot local et de savoir quoi ajouter ou valider.",
      context: "A lancer tres souvent avant un add, un commit, un pull ou un merge.",
      concept: "Working directory",
      mistakeTip: "git log montre l'historique ; git status montre l'etat actuel."
    },
    {
      id: 3,
      level: 1,
      category: "Staging",
      task: "Tu veux ajouter tous les fichiers modifies dans la zone de staging. Quelle commande utilises-tu ?",
      expectedAnswers: ["git add ."],
      acceptedAlternatives: [
        { answer: "git add -A", note: "git add -A fonctionne aussi : il prend en compte les ajouts, modifications et suppressions." }
      ],
      hint: "Le point represente le dossier courant.",
      explanation: "git add . prepare les changements du dossier courant pour le prochain commit.",
      context: "A utiliser quand tu veux preparer un lot complet de modifications.",
      concept: "Staging area",
      mistakeTip: "git add ne sauvegarde pas dans l'historique ; il prepare le prochain commit."
    },
    {
      id: 4,
      level: 1,
      category: "Staging",
      task: "Tu veux ajouter uniquement le fichier fichier.txt dans la zone de staging. Quelle commande utilises-tu ?",
      expectedAnswers: ["git add fichier.txt"],
      acceptedPatterns: [
        { pattern: "^git add\\s+[^\\s]+$", note: "Oui : git add suivi d'un nom de fichier ajoute seulement ce fichier." }
      ],
      hint: "Ecris git add puis le nom du fichier.",
      explanation: "git add fichier.txt prepare seulement ce fichier pour le prochain commit.",
      context: "Utile quand tu veux faire un commit precis sans inclure toutes tes modifications.",
      concept: "Staging area",
      mistakeTip: "git add . ajouterait tout le dossier, pas seulement un fichier cible."
    },
    {
      id: 5,
      level: 1,
      category: "Commit",
      task: "Tu veux enregistrer les fichiers staged avec un message. Quelle commande utilises-tu ?",
      expectedAnswers: ['git commit -m "message"'],
      acceptedPatterns: [
        { pattern: "^git commit\\s+-m\\s+([\"']).+\\1$", note: "Parfait : le message explique le changement enregistre." }
      ],
      hint: "L'option -m permet d'ecrire le message directement.",
      explanation: "git commit -m \"message\" cree un point de sauvegarde local avec les fichiers qui sont deja en staging.",
      context: "A utiliser apres git add, quand ton changement forme une etape claire.",
      concept: "Commit",
      mistakeTip: "Un commit n'envoie rien sur GitHub ; il sauvegarde localement."
    },
    {
      id: 6,
      level: 1,
      category: "Commit",
      task: "Tu veux afficher l'historique des commits de facon compacte, une ligne par commit. Quelle commande utilises-tu ?",
      expectedAnswers: ["git log --oneline"],
      hint: "C'est git log avec une option qui raccourcit l'affichage.",
      explanation: "git log --oneline affiche chaque commit sur une seule ligne avec son identifiant court.",
      context: "Pratique pour comprendre rapidement l'historique d'un projet.",
      concept: "Historique",
      mistakeTip: "git status ne montre pas les anciens commits."
    },
    {
      id: 7,
      level: 1,
      category: "Statut",
      task: "Tu veux voir les modifications non staged ligne par ligne avant de les ajouter. Quelle commande utilises-tu ?",
      expectedAnswers: ["git diff"],
      hint: "Cette commande compare ton dossier de travail avec la derniere version staged ou commitee.",
      explanation: "git diff affiche les differences qui ne sont pas encore dans la zone de staging.",
      context: "A utiliser avant git add pour relire ce que tu t'appretes a preparer.",
      concept: "Working directory",
      mistakeTip: "git diff --staged sert aux changements deja ajoutes au staging."
    },
    {
      id: 8,
      level: 1,
      category: "Staging",
      task: "Tu veux relire les changements deja places dans la zone de staging. Quelle commande utilises-tu ?",
      expectedAnswers: ["git diff --staged"],
      acceptedAlternatives: [
        { answer: "git diff --cached", note: "git diff --cached est un synonyme historique de git diff --staged." }
      ],
      hint: "Ajoute l'option --staged a git diff.",
      explanation: "git diff --staged montre exactement ce qui partira dans le prochain commit.",
      context: "Tres utile pour verifier un commit avant de l'enregistrer.",
      concept: "Staging area",
      mistakeTip: "git diff seul ne montre pas les changements deja staged."
    },
    {
      id: 9,
      level: 1,
      category: "Annulation / restauration",
      task: "Tu as modifie fichier.txt mais tu veux annuler ces modifications locales non staged. Quelle commande utilises-tu ?",
      expectedAnswers: ["git restore fichier.txt"],
      acceptedPatterns: [
        { pattern: "^git restore\\s+[^\\s]+$", note: "Oui : git restore suivi d'un fichier restaure ce fichier depuis la derniere version connue." }
      ],
      hint: "Attention : cette commande supprime les changements locaux du fichier.",
      explanation: "git restore fichier.txt remet le fichier dans l'etat du dernier commit si les modifications ne sont pas staged.",
      context: "A utiliser quand tu veux abandonner un changement local.",
      concept: "Restauration",
      mistakeTip: "Ne l'utilise pas si tu veux garder ton travail : la modification sera perdue."
    },
    {
      id: 10,
      level: 1,
      category: "Annulation / restauration",
      task: "Tu veux supprimer fichier.txt du projet et enregistrer cette suppression dans Git. Quelle commande utilises-tu ?",
      expectedAnswers: ["git rm fichier.txt"],
      acceptedPatterns: [
        { pattern: "^git rm\\s+[^\\s]+$", note: "Oui : git rm supprime le fichier et prepare la suppression pour le commit." }
      ],
      hint: "C'est la version Git de la suppression d'un fichier suivi.",
      explanation: "git rm fichier.txt supprime le fichier et ajoute cette suppression au staging.",
      context: "A utiliser pour retirer proprement un fichier deja suivi par Git.",
      concept: "Fichier suivi",
      mistakeTip: "Supprimer le fichier dans l'explorateur marche aussi, mais il faudra ensuite faire git add."
    },
    {
      id: 11,
      level: 1,
      category: "Statut",
      task: "Tu veux renommer ancien.txt en nouveau.txt tout en laissant Git suivre le changement. Quelle commande utilises-tu ?",
      expectedAnswers: ["git mv ancien.txt nouveau.txt"],
      acceptedPatterns: [
        { pattern: "^git mv\\s+[^\\s]+\\s+[^\\s]+$", note: "Oui : git mv deplace ou renomme un fichier suivi." }
      ],
      hint: "La commande ressemble a mv, avec git devant.",
      explanation: "git mv ancien.txt nouveau.txt renomme le fichier et prepare ce renommage pour le commit.",
      context: "Utile pour garder un historique lisible lors d'un renommage.",
      concept: "Fichier suivi",
      mistakeTip: "Si tu renommes a la main, pense a verifier avec git status."
    },
    {
      id: 12,
      level: 1,
      category: "Initialisation",
      task: "Tu veux configurer ton nom d'auteur Git pour tous tes projets. Quelle commande utilises-tu ?",
      expectedAnswers: ['git config --global user.name "Ton Nom"'],
      acceptedPatterns: [
        { pattern: "^git config\\s+--global\\s+user\\.name\\s+([\"']).+\\1$", note: "Oui : cette configuration globale sera reutilisee dans tes depots." }
      ],
      hint: "Utilise git config --global user.name.",
      explanation: "git config --global user.name \"Ton Nom\" definit le nom qui apparaitra dans tes commits.",
      context: "A faire une fois sur une machine ou quand tu changes d'identite Git.",
      concept: "Configuration Git",
      mistakeTip: "Le nom Git n'est pas le nom du depot distant."
    },
    {
      id: 13,
      level: 2,
      category: "Branches",
      task: "Tu veux lister les branches locales de ton depot. Quelle commande utilises-tu ?",
      expectedAnswers: ["git branch"],
      hint: "Sans option, cette commande affiche les branches locales.",
      explanation: "git branch liste les branches locales et indique la branche courante avec une etoile.",
      context: "A utiliser pour savoir quelles lignes de travail existent localement.",
      concept: "Branch",
      mistakeTip: "git branch ne change pas de branche quand il est utilise seul."
    },
    {
      id: 14,
      level: 2,
      category: "Branches",
      task: "Tu veux creer une branche appelee test sans changer de branche tout de suite. Quelle commande utilises-tu ?",
      expectedAnswers: ["git branch test"],
      acceptedPatterns: [
        { pattern: "^git branch\\s+[^\\s]+$", note: "Oui : git branch suivi d'un nom cree une branche sans basculer dessus." }
      ],
      hint: "git branch peut creer une branche quand tu ajoutes un nom.",
      explanation: "git branch test cree la branche test a partir du commit actuel.",
      context: "Utile si tu veux preparer une branche mais continuer a travailler ou tu es.",
      concept: "Branch",
      mistakeTip: "git switch -c test creerait la branche et basculerait dessus."
    },
    {
      id: 15,
      level: 2,
      category: "Branches",
      task: "Tu veux te placer sur la branche test deja existante. Quelle commande utilises-tu ?",
      expectedAnswers: ["git switch test"],
      acceptedAlternatives: [
        { answer: "git checkout test", note: "git checkout test fonctionne aussi, mais git switch est plus clair pour changer de branche." }
      ],
      acceptedPatterns: [
        { pattern: "^git switch\\s+[^\\s]+$", note: "Oui : git switch change de branche." },
        { pattern: "^git checkout\\s+[^\\s]+$", note: "git checkout peut aussi changer de branche, meme si git switch est plus moderne." }
      ],
      hint: "La commande moderne pour changer de branche est git switch.",
      explanation: "git switch test change la branche active pour travailler sur test.",
      context: "A utiliser avant de modifier du code dans une branche precise.",
      concept: "Branch",
      mistakeTip: "Creer une branche et changer de branche sont deux actions differentes."
    },
    {
      id: 16,
      level: 2,
      category: "Branches",
      task: "Tu veux creer une nouvelle branche feature et te placer dessus immediatement. Quelle commande utilises-tu ?",
      expectedAnswers: ["git switch -c feature"],
      acceptedAlternatives: [
        { answer: "git checkout -b feature", note: "git checkout -b feature fonctionne aussi ; git switch -c est plus explicite." }
      ],
      acceptedPatterns: [
        { pattern: "^git switch\\s+-c\\s+[^\\s]+$", note: "Oui : -c cree la branche puis bascule dessus." },
        { pattern: "^git checkout\\s+-b\\s+[^\\s]+$", note: "C'est l'ancienne syntaxe, encore tres utilisee." }
      ],
      hint: "Ajoute -c a git switch.",
      explanation: "git switch -c feature cree la branche feature puis la rend active.",
      context: "A utiliser au debut d'une nouvelle fonctionnalite.",
      concept: "Branch",
      mistakeTip: "git branch feature creerait la branche sans te placer dessus."
    },
    {
      id: 17,
      level: 2,
      category: "Branches",
      task: "Tu veux revenir sur la branche main. Quelle commande utilises-tu ?",
      expectedAnswers: ["git switch main"],
      acceptedAlternatives: [
        { answer: "git checkout main", note: "git checkout main est accepte, mais git switch main exprime mieux l'intention." }
      ],
      hint: "Utilise git switch avec le nom de la branche.",
      explanation: "git switch main place ton dossier de travail sur la branche main.",
      context: "A faire avant de fusionner une branche dans main ou de synchroniser main.",
      concept: "Main / Master",
      mistakeTip: "Assure-toi d'avoir sauvegarde ou range tes changements avant de changer de branche."
    },
    {
      id: 18,
      level: 2,
      category: "Merge",
      task: "Tu es sur main et tu veux fusionner la branche test dans la branche actuelle. Quelle commande utilises-tu ?",
      expectedAnswers: ["git merge test"],
      acceptedPatterns: [
        { pattern: "^git merge\\s+[^\\s]+$", note: "Oui : git merge fusionne la branche indiquee dans la branche courante." }
      ],
      hint: "Le merge agit sur la branche ou tu te trouves.",
      explanation: "git merge test integre les commits de test dans la branche actuelle.",
      context: "A utiliser apres etre place sur la branche qui doit recevoir les changements.",
      concept: "Merge",
      mistakeTip: "La branche ecrite apres git merge est la source, pas la destination."
    },
    {
      id: 19,
      level: 2,
      category: "Branches",
      task: "Tu veux supprimer localement une branche test deja fusionnee. Quelle commande utilises-tu ?",
      expectedAnswers: ["git branch -d test"],
      acceptedPatterns: [
        { pattern: "^git branch\\s+-d\\s+[^\\s]+$", note: "Oui : -d supprime une branche locale deja fusionnee." }
      ],
      hint: "Utilise git branch avec l'option -d.",
      explanation: "git branch -d test supprime la branche locale test si Git juge que c'est sans risque.",
      context: "A faire apres une fusion pour garder un depot propre.",
      concept: "Branch",
      mistakeTip: "git branch -D force la suppression ; evite-le si tu n'es pas sur."
    },
    {
      id: 20,
      level: 2,
      category: "Branches",
      task: "Tu veux renommer la branche courante en main. Quelle commande utilises-tu ?",
      expectedAnswers: ["git branch -M main"],
      hint: "L'option -M renomme la branche courante, meme si le nom existe.",
      explanation: "git branch -M main renomme la branche actuelle en main.",
      context: "Souvent utilise avant le premier push vers GitHub.",
      concept: "Main / Master",
      mistakeTip: "Cette commande renomme localement ; elle ne cree pas le depot GitHub."
    },
    {
      id: 21,
      level: 2,
      category: "Commit",
      task: "Tu veux visualiser l'historique sous forme de graphe avec toutes les branches. Quelle commande utilises-tu ?",
      expectedAnswers: ["git log --graph --oneline --all"],
      acceptedAlternatives: [
        { answer: "git log --oneline --graph --all", note: "L'ordre de ces options n'a pas d'importance ici." }
      ],
      hint: "Combine --graph, --oneline et --all.",
      explanation: "git log --graph --oneline --all montre les commits et les relations entre branches.",
      context: "Tres utile pour comprendre une divergence ou une fusion.",
      concept: "Historique",
      mistakeTip: "git log --oneline seul peut cacher les branches non accessibles depuis la branche actuelle."
    },
    {
      id: 22,
      level: 2,
      category: "Branches",
      task: "Tu veux comparer les differences entre main et test. Quelle commande utilises-tu ?",
      expectedAnswers: ["git diff main..test"],
      acceptedAlternatives: [
        { answer: "git diff main test", note: "Cette syntaxe compare aussi les deux branches." }
      ],
      acceptedPatterns: [
        { pattern: "^git diff\\s+[^\\s]+\\.\\.[^\\s]+$", note: "Oui : les deux points permettent de comparer deux references." },
        { pattern: "^git diff\\s+[^\\s]+\\s+[^\\s]+$", note: "Oui : git diff peut comparer deux branches donnees." }
      ],
      hint: "git diff peut recevoir deux noms de branches.",
      explanation: "git diff main..test affiche ce qui change entre les deux branches.",
      context: "A utiliser avant un merge pour anticiper les changements.",
      concept: "Branch",
      mistakeTip: "Comparer n'est pas fusionner : cette commande ne modifie pas le code."
    },
    {
      id: 23,
      level: 2,
      category: "Conflits",
      task: "Un merge vient de creer des conflits et tu veux abandonner ce merge pour revenir avant la tentative. Quelle commande utilises-tu ?",
      expectedAnswers: ["git merge --abort"],
      hint: "C'est une option de git merge.",
      explanation: "git merge --abort annule le merge en cours et tente de restaurer l'etat precedent.",
      context: "A utiliser quand tu ne veux pas continuer la resolution des conflits maintenant.",
      concept: "Conflit Git",
      mistakeTip: "git reset --hard est plus dangereux car il peut effacer des modifications locales."
    },
    {
      id: 24,
      level: 3,
      category: "Remote",
      task: "Tu veux voir les depots distants connectes a ton projet. Quelle commande utilises-tu ?",
      expectedAnswers: ["git remote -v"],
      hint: "L'option -v affiche les URL.",
      explanation: "git remote -v liste les remotes et leurs URL de lecture/ecriture.",
      context: "A utiliser pour verifier que ton depot local pointe vers le bon GitHub.",
      concept: "Remote",
      mistakeTip: "git status ne montre pas toujours l'URL du remote."
    },
    {
      id: 25,
      level: 3,
      category: "Remote",
      task: "Tu veux connecter ton projet local a un depot GitHub distant nomme origin. Quelle commande utilises-tu ?",
      expectedAnswers: ["git remote add origin URL"],
      acceptedPatterns: [
        { pattern: "^git remote add origin\\s+\\S+$", note: "Oui : origin devient le nom court du depot distant." }
      ],
      hint: "La commande commence par git remote add origin.",
      explanation: "git remote add origin URL ajoute un lien vers le depot distant GitHub.",
      context: "A faire une fois avant le premier push d'un depot local vers GitHub.",
      concept: "Origin",
      mistakeTip: "Cette commande connecte le remote ; elle n'envoie pas encore ton code."
    },
    {
      id: 26,
      level: 3,
      category: "Remote",
      task: "Ton remote origin pointe vers la mauvaise URL et tu veux la remplacer. Quelle commande utilises-tu ?",
      expectedAnswers: ["git remote set-url origin URL"],
      acceptedPatterns: [
        { pattern: "^git remote set-url origin\\s+\\S+$", note: "Oui : set-url modifie l'URL d'un remote existant." }
      ],
      hint: "Il ne faut pas ajouter un deuxieme origin, il faut modifier son URL.",
      explanation: "git remote set-url origin URL remplace l'adresse du remote origin.",
      context: "A utiliser quand le depot distant a change ou quand l'URL etait incorrecte.",
      concept: "Remote",
      mistakeTip: "git remote add origin echouera si origin existe deja."
    },
    {
      id: 27,
      level: 3,
      category: "Push / Pull / Fetch",
      task: "Tu veux envoyer ton code local vers GitHub pour la premiere fois sur la branche main. Quelle commande utilises-tu ?",
      expectedAnswers: ["git push -u origin main"],
      acceptedAlternatives: [
        { answer: "git push origin main", note: "git push origin main peut envoyer le code, mais -u est recommande la premiere fois pour memoriser le lien avec origin/main." }
      ],
      hint: "La premiere fois, ajoute -u pour definir l'upstream.",
      explanation: "git push -u origin main envoie la branche main et associe la branche locale a la branche distante.",
      context: "A utiliser au premier envoi d'une branche locale vers GitHub.",
      concept: "Push",
      mistakeTip: "push envoie ton historique local ; il ne recupere pas les nouveautes."
    },
    {
      id: 28,
      level: 3,
      category: "Push / Pull / Fetch",
      task: "La branche main est deja configuree avec GitHub et tu veux envoyer tes nouveaux commits. Quelle commande utilises-tu ?",
      expectedAnswers: ["git push"],
      acceptedAlternatives: [
        { answer: "git push origin main", note: "C'est correct aussi ; git push suffit quand l'upstream est deja configure." }
      ],
      hint: "Si l'upstream existe deja, la commande courte suffit.",
      explanation: "git push envoie les commits locaux vers la branche distante associee.",
      context: "A utiliser apres un ou plusieurs commits locaux.",
      concept: "Push",
      mistakeTip: "git commit cree le commit local ; git push l'envoie sur GitHub."
    },
    {
      id: 29,
      level: 3,
      category: "Push / Pull / Fetch",
      task: "Tu veux recuperer les nouveautes depuis GitHub sans modifier ton code local. Quelle commande utilises-tu ?",
      expectedAnswers: ["git fetch origin"],
      misconceptions: [
        {
          pattern: "^git merge\\s+origin/main$",
          message: "Cette commande fusionne des changements deja recuperes. Pour recuperer sans modifier ton code local, utilise git fetch origin."
        },
        {
          pattern: "^git pull(\\s+.*)?$",
          message: "git pull recupere puis fusionne. Ici, on veut seulement recuperer les informations distantes."
        }
      ],
      hint: "fetch telecharge les informations distantes sans fusionner.",
      explanation: "git fetch origin met a jour les references distantes comme origin/main sans toucher a ta branche locale.",
      context: "A utiliser pour inspecter les changements distants avant de les integrer.",
      concept: "Fetch",
      mistakeTip: "fetch est plus prudent que pull car il ne modifie pas directement ton code."
    },
    {
      id: 30,
      level: 3,
      category: "Push / Pull / Fetch",
      task: "Tu veux recuperer et fusionner directement les nouveautes depuis GitHub dans main. Quelle commande utilises-tu ?",
      expectedAnswers: ["git pull origin main"],
      acceptedAlternatives: [
        { answer: "git pull", note: "git pull suffit si ta branche locale suit deja origin/main." }
      ],
      hint: "pull = fetch + integration.",
      explanation: "git pull origin main recupere les commits de origin/main puis les integre dans la branche courante.",
      context: "A utiliser quand tu veux synchroniser directement ton code local avec GitHub.",
      concept: "Pull",
      mistakeTip: "Si tu veux seulement observer les nouveautes, utilise fetch."
    },
    {
      id: 31,
      level: 3,
      category: "Remote",
      task: "Tu veux copier sur ta machine un depot GitHub qui existe deja. Quelle commande utilises-tu ?",
      expectedAnswers: ["git clone URL"],
      acceptedPatterns: [
        { pattern: "^git clone\\s+\\S+$", note: "Oui : git clone telecharge le depot et configure souvent origin automatiquement." }
      ],
      hint: "Cette commande cree un nouveau dossier a partir d'une URL.",
      explanation: "git clone URL recupere un depot distant complet sur ta machine.",
      context: "A utiliser quand le projet existe deja sur GitHub ou un autre serveur Git.",
      concept: "Remote",
      mistakeTip: "git init sert a demarrer un depot vide localement ; clone part d'un depot existant."
    },
    {
      id: 32,
      level: 3,
      category: "Remote",
      task: "Tu veux supprimer le lien distant origin de ton depot local. Quelle commande utilises-tu ?",
      expectedAnswers: ["git remote remove origin"],
      acceptedAlternatives: [
        { answer: "git remote rm origin", note: "git remote rm origin est une forme courte equivalente." }
      ],
      hint: "Utilise git remote remove avec le nom du remote.",
      explanation: "git remote remove origin retire la configuration du remote origin.",
      context: "A utiliser si le lien distant ne doit plus exister dans ce depot local.",
      concept: "Remote",
      mistakeTip: "Cela ne supprime pas le depot sur GitHub ; seulement le lien local."
    },
    {
      id: 33,
      level: 3,
      category: "Branches",
      task: "Tu veux afficher les branches distantes connues par ton depot local. Quelle commande utilises-tu ?",
      expectedAnswers: ["git branch -r"],
      hint: "L'option -r signifie remote.",
      explanation: "git branch -r liste les branches distantes suivies localement, comme origin/main.",
      context: "A utiliser apres un fetch pour voir ce qui existe cote GitHub.",
      concept: "Remote",
      mistakeTip: "git branch seul affiche seulement les branches locales."
    },
    {
      id: 34,
      level: 3,
      category: "Push / Pull / Fetch",
      task: "Tu veux supprimer la branche distante test sur GitHub. Quelle commande utilises-tu ?",
      expectedAnswers: ["git push origin --delete test"],
      acceptedPatterns: [
        { pattern: "^git push\\s+origin\\s+--delete\\s+[^\\s]+$", note: "Oui : cette syntaxe demande au remote de supprimer la branche." }
      ],
      hint: "La suppression distante passe par git push origin --delete.",
      explanation: "git push origin --delete test supprime la branche test sur le depot distant.",
      context: "A utiliser apres fusion d'une branche distante devenue inutile.",
      concept: "Push",
      mistakeTip: "git branch -d test supprime seulement la branche locale."
    },
    {
      id: 35,
      level: 3,
      category: "Push / Pull / Fetch",
      task: "Tu veux recuperer les changements de GitHub puis rejouer tes commits locaux par-dessus. Quelle commande utilises-tu ?",
      expectedAnswers: ["git pull --rebase origin main"],
      acceptedAlternatives: [
        { answer: "git pull --rebase", note: "C'est correct si l'upstream de ta branche est deja configure." }
      ],
      hint: "C'est un pull avec l'option --rebase.",
      explanation: "git pull --rebase origin main recupere les commits distants puis replace tes commits locaux apres eux.",
      context: "Utile pour garder un historique plus lineaire quand l'equipe l'accepte.",
      concept: "Pull",
      mistakeTip: "Le rebase reecrit l'ordre local des commits ; evite-le si tu n'es pas sur de la strategie de l'equipe."
    },
    {
      id: 36,
      level: 4,
      category: "Conflits",
      task: "Tu as resolu un conflit dans fichier.txt et tu veux indiquer a Git que le fichier est pret. Quelle commande utilises-tu ?",
      expectedAnswers: ["git add fichier.txt"],
      acceptedPatterns: [
        { pattern: "^git add\\s+[^\\s]+$", note: "Oui : apres resolution d'un conflit, git add marque le fichier comme resolu." }
      ],
      hint: "Apres avoir corrige le fichier, on le remet dans le staging.",
      explanation: "git add fichier.txt signale que le conflit de ce fichier est resolu et prepare la suite du merge.",
      context: "A utiliser apres avoir supprime les marqueurs <<<<<<<, ======= et >>>>>>>.",
      concept: "Conflit Git",
      mistakeTip: "git commit vient apres avoir ajoute tous les fichiers conflictuels resolus."
    },
    {
      id: 37,
      level: 4,
      category: "Branches",
      task: "Tu veux connaitre uniquement le nom de la branche courante. Quelle commande utilises-tu ?",
      expectedAnswers: ["git branch --show-current"],
      acceptedAlternatives: [
        { answer: "git status", note: "git status indique aussi la branche, mais git branch --show-current repond plus directement." }
      ],
      hint: "git branch a une option qui affiche seulement la branche active.",
      explanation: "git branch --show-current affiche le nom de la branche actuellement active.",
      context: "Utile avant un commit, un merge ou un push pour eviter de travailler sur la mauvaise branche.",
      concept: "Branch",
      mistakeTip: "Toujours verifier la branche avant une action importante."
    },
    {
      id: 38,
      level: 4,
      category: "Annulation / restauration",
      task: "Tu as ajoute fichier.txt au staging par erreur et tu veux le retirer du staging sans supprimer tes modifications. Quelle commande utilises-tu ?",
      expectedAnswers: ["git restore --staged fichier.txt"],
      acceptedPatterns: [
        { pattern: "^git restore\\s+--staged\\s+[^\\s]+$", note: "Oui : le fichier sort du staging, mais tes modifications restent dans le dossier de travail." }
      ],
      hint: "Utilise restore avec l'option --staged.",
      explanation: "git restore --staged fichier.txt retire le fichier de la zone de staging sans effacer le travail local.",
      context: "A utiliser pour corriger le contenu du prochain commit.",
      concept: "Staging area",
      mistakeTip: "git restore fichier.txt sans --staged peut effacer des modifications locales."
    },
    {
      id: 39,
      level: 4,
      category: "Annulation / restauration",
      task: "Tu veux annuler le dernier commit mais garder les modifications pretes en staging. Quelle commande utilises-tu ?",
      expectedAnswers: ["git reset --soft HEAD~1"],
      hint: "soft annule le commit sans enlever les changements du staging.",
      explanation: "git reset --soft HEAD~1 retire le dernier commit de l'historique local mais garde son contenu staged.",
      context: "Utile pour refaire un commit avec un meilleur message ou ajouter un oubli.",
      concept: "Historique",
      mistakeTip: "Evite de reecrire un commit deja partage sans comprendre les consequences."
    },
    {
      id: 40,
      level: 4,
      category: "Annulation / restauration",
      task: "Tu veux annuler le dernier commit et perdre aussi les modifications associees. Quelle commande utilises-tu ?",
      expectedAnswers: ["git reset --hard HEAD~1"],
      hint: "hard est destructif : il remet le dossier dans l'etat choisi.",
      explanation: "git reset --hard HEAD~1 supprime le dernier commit local et remet les fichiers dans l'etat precedent.",
      context: "A utiliser seulement si tu es certain de vouloir perdre ces changements.",
      concept: "Historique",
      mistakeTip: "Cette commande peut detruire du travail local. Verifie avec git status avant."
    },
    {
      id: 41,
      level: 4,
      category: "Annulation / restauration",
      task: "Tu veux mettre tes modifications de cote temporairement pour changer de branche proprement. Quelle commande utilises-tu ?",
      expectedAnswers: ["git stash"],
      acceptedAlternatives: [
        { answer: "git stash push", note: "git stash push est la forme explicite de la meme action." }
      ],
      hint: "Cette commande range le travail en cours dans une pile temporaire.",
      explanation: "git stash met de cote les modifications suivies afin de retrouver un dossier de travail propre.",
      context: "Utile avant un pull, un switch ou une intervention rapide sur une autre branche.",
      concept: "Working directory",
      mistakeTip: "Le stash n'est pas un commit : pense a le reappliquer ou a le supprimer ensuite."
    },
    {
      id: 42,
      level: 4,
      category: "Annulation / restauration",
      task: "Tu veux reappliquer les dernieres modifications mises de cote avec stash et les retirer de la pile. Quelle commande utilises-tu ?",
      expectedAnswers: ["git stash pop"],
      hint: "pop applique puis supprime l'entree du stash.",
      explanation: "git stash pop reapplique le dernier stash et le retire de la liste des stashes.",
      context: "A utiliser quand tu reviens a ton travail mis temporairement de cote.",
      concept: "Working directory",
      mistakeTip: "git stash apply reapplique sans supprimer le stash."
    },
    {
      id: 43,
      level: 4,
      category: "Remote",
      task: "GitHub refuse ton push et tu suspectes une mauvaise URL distante. Quelle commande lances-tu d'abord pour verifier ?",
      expectedAnswers: ["git remote -v"],
      hint: "Avant de corriger, inspecte les remotes configures.",
      explanation: "git remote -v affiche les URL associees a origin pour verifier si elles pointent vers le bon depot.",
      context: "A utiliser avant git remote set-url origin URL.",
      concept: "Remote",
      mistakeTip: "Changer l'URL sans verifier peut masquer le vrai probleme."
    },
    {
      id: 44,
      level: 4,
      category: "Push / Pull / Fetch",
      task: "Tu as fait git fetch origin et tu veux integrer origin/main dans ta branche actuelle. Quelle commande utilises-tu ?",
      expectedAnswers: ["git merge origin/main"],
      hint: "Apres fetch, la branche distante connue s'appelle souvent origin/main.",
      explanation: "git merge origin/main fusionne dans la branche courante les changements recuperes depuis le remote.",
      context: "A utiliser quand tu veux une synchronisation controlee en deux temps : fetch puis merge.",
      concept: "Fetch",
      mistakeTip: "git fetch seul ne modifie pas ta branche locale."
    },
    {
      id: 45,
      level: 4,
      category: "VS Code / Git Bash",
      task: "Tu veux ouvrir le dossier courant dans la meme fenetre VS Code depuis Git Bash. Quelle commande utilises-tu ?",
      expectedAnswers: ["code -r ."],
      acceptedAlternatives: [
        { answer: "code .", note: "code . ouvre aussi le dossier, mais -r reutilise la fenetre VS Code actuelle." }
      ],
      hint: "code ouvre VS Code, -r reutilise la fenetre, . represente le dossier courant.",
      explanation: "code -r . ouvre le dossier courant dans la fenetre VS Code deja active.",
      context: "Pratique quand tu navigues avec Git Bash et veux revenir dans l'editeur.",
      concept: "VS Code / Git Bash",
      mistakeTip: "Si code n'est pas reconnu, la commande Shell Command de VS Code doit etre installee dans le PATH."
    },
    {
      id: 46,
      level: 4,
      category: "Branches",
      task: "Tu es sur une branche appelee master et tu veux la renommer en main. Quelle commande utilises-tu ?",
      expectedAnswers: ["git branch -M main"],
      hint: "Cette commande permet de renommer la branche actuelle.",
      explanation: "git branch -M main renomme la branche locale actuelle en main. L'option -M force le renommage meme si une branche du meme nom existe deja.",
      context: "A utiliser quand ta branche principale locale s'appelle encore master et que tu veux travailler avec main.",
      concept: "Passer de master a main",
      mistakeTip: "Cette action est locale : elle ne change pas encore la branche par defaut sur GitHub."
    },
    {
      id: 47,
      level: 4,
      category: "Push / Pull / Fetch",
      task: "Tu as renomme ta branche locale en main et tu veux l'envoyer vers GitHub pour la premiere fois. Quelle commande utilises-tu ?",
      expectedAnswers: ["git push -u origin main"],
      acceptedAlternatives: [
        { answer: "git push origin main", note: "La branche est bien envoyee, mais -u est recommande la premiere fois pour creer le lien de suivi avec origin/main." }
      ],
      hint: "Il faut pousser la branche main vers le depot distant origin.",
      explanation: "git push -u origin main envoie la branche main sur GitHub et cree un lien de suivi entre la branche locale et la branche distante.",
      context: "A faire apres avoir renomme la branche locale en main.",
      concept: "Passer de master a main",
      mistakeTip: "GitHub ne peut pas utiliser main comme branche par defaut si main n'existe pas encore sur GitHub."
    },
    {
      id: 48,
      level: 4,
      category: "Remote",
      task: "Tu veux supprimer la branche master sur GitHub apres avoir defini main comme branche par defaut. Quelle commande utilises-tu ?",
      expectedAnswers: ["git push origin --delete master"],
      hint: "Cette commande supprime une branche sur le depot distant.",
      explanation: "git push origin --delete master demande a GitHub de supprimer la branche distante master. Cette commande fonctionne seulement si master n'est plus la branche par defaut.",
      context: "A faire seulement apres avoir envoye main sur GitHub puis choisi main comme branche par defaut dans GitHub.",
      concept: "Passer de master a main",
      mistakeTip: "Si master est encore la branche par defaut, GitHub refusera sa suppression."
    },
    {
      id: 49,
      level: 4,
      category: "Remote",
      task: "Tu tapes git push origin --delete master et GitHub repond : refusing to delete the current branch. Quelle est la cause ?",
      expectedAnswers: ["master est encore la branche par defaut sur GitHub"],
      acceptedPatterns: [
        { pattern: "^master est (encore )?la branche par defaut( sur github)?$", note: "Oui : GitHub protege la branche par defaut." },
        { pattern: "^il faut changer la branche par defaut( sur github)?$", note: "Exact : il faut d'abord choisir main comme branche par defaut dans GitHub." },
        { pattern: "^main n'?est pas encore (la )?branche par defaut( sur github)?$", note: "Oui : main doit devenir la branche par defaut avant de supprimer master." }
      ],
      hint: "GitHub refuse de supprimer la branche principale actuelle.",
      explanation: "GitHub protege la branche par defaut. Avant de supprimer master, il faut aller dans les parametres du depot GitHub et definir main comme branche par defaut.",
      context: "Cette correction se fait dans GitHub : Repository -> Settings -> Branches -> Default branch.",
      concept: "Passer de master a main",
      mistakeTip: "Git agit en local, mais la branche par defaut se regle dans l'interface GitHub."
    }
  ],

  classificationCategories: [
    "Verification locale",
    "Staging",
    "Sauvegarde locale",
    "Depot distant",
    "Envoi vers GitHub",
    "Recuperation / fusion",
    "Branche",
    "Annulation"
  ],

  classificationItems: [
    { command: "git status", category: "Verification locale", explanation: "Montre l'etat du dossier de travail et du staging." },
    { command: "git add .", category: "Staging", explanation: "Prepare tous les changements du dossier courant." },
    { command: 'git commit -m "message"', category: "Sauvegarde locale", explanation: "Cree un point d'historique local." },
    { command: "git remote -v", category: "Depot distant", explanation: "Affiche les remotes et leurs URL." },
    { command: "git push origin main", category: "Envoi vers GitHub", explanation: "Envoie les commits locaux vers GitHub." },
    { command: "git pull origin main", category: "Recuperation / fusion", explanation: "Recupere puis integre les nouveautes distantes." },
    { command: "git fetch origin", category: "Recuperation / fusion", explanation: "Recupere sans fusionner." },
    { command: "git merge test", category: "Branche", explanation: "Integre une branche dans la branche actuelle." },
    { command: "git switch -c feature", category: "Branche", explanation: "Cree une branche et bascule dessus." },
    { command: "git restore --staged fichier.txt", category: "Annulation", explanation: "Retire un fichier du staging sans perdre le travail." }
  ],

  orderScenarios: [
    {
      id: "new-project",
      title: "Nouveau projet vers GitHub",
      description: "Tu crees un nouveau projet local et tu veux l'envoyer sur GitHub.",
      steps: [
        "git init",
        "git status",
        "git add .",
        'git commit -m "Initial commit"',
        "git branch -M main",
        "git remote add origin URL",
        "git push -u origin main"
      ]
    },
    {
      id: "controlled-sync",
      title: "Synchronisation controlee",
      description: "Tu veux recuperer les modifications depuis GitHub de maniere controlee.",
      steps: [
        "git status",
        "git fetch origin",
        "git merge origin/main"
      ]
    },
    {
      id: "save-change",
      title: "Sauvegarder une modification",
      description: "Tu modifies un fichier puis tu veux sauvegarder la modification.",
      steps: [
        "git status",
        "git add nom-du-fichier",
        'git commit -m "Message clair"'
      ]
    },
    {
      id: "master-to-main",
      title: "Remplacer master par main",
      description: "Tu veux remplacer master par main sur GitHub.",
      steps: [
        "git branch",
        "git branch -M main",
        "git push -u origin main",
        "Aller dans GitHub -> Settings -> Branches -> Default branch",
        "Choisir main comme branche par defaut",
        "git push origin --delete master"
      ]
    }
  ],

  concepts: [
    {
      name: "Passer de master a main",
      definition: "master et main sont simplement des noms de branches. main est souvent utilise comme branche principale moderne.",
      analogy: "Comme renommer le dossier principal d'un projet puis indiquer a GitHub que ce nouveau nom est le dossier officiel.",
      command: "git branch -M main",
      example: "Tu renommes master en main, tu envoies main sur GitHub, tu choisis main comme branche par defaut, puis tu supprimes master.",
      details: [
        "git branch -M main renomme la branche locale actuelle en main.",
        "git push -u origin main envoie main vers GitHub pour la premiere fois.",
        "GitHub -> Settings -> Branches -> Default branch -> main rend main principale cote GitHub.",
        "git push origin --delete master supprime master sur GitHub seulement si master n'est plus la branche par defaut."
      ],
      warning: "Si GitHub refuse de supprimer master, cela signifie souvent que master est encore la branche par defaut."
    },
    {
      name: "Git local vs GitHub distant",
      definition: "Git garde l'historique sur ta machine ; GitHub heberge une copie distante partageable.",
      analogy: "Comme un cahier personnel et une bibliotheque commune.",
      command: "git remote -v",
      example: "Tu commits localement, puis tu pushes pour partager."
    },
    {
      name: "Working directory",
      definition: "C'est le dossier ou tu modifies tes fichiers.",
      analogy: "Ton bureau de travail avant de ranger les documents.",
      command: "git status",
      example: "Un fichier modifie apparait dans le working directory."
    },
    {
      name: "Staging area",
      definition: "Zone de preparation du prochain commit.",
      analogy: "Un plateau ou tu poses seulement ce que tu veux envoyer en caisse.",
      command: "git add .",
      example: "Tu ajoutes deux fichiers, puis tu commits seulement ces deux fichiers."
    },
    {
      name: "Commit",
      definition: "Point de sauvegarde local dans l'historique Git.",
      analogy: "Une photo propre de ton projet a un instant donne.",
      command: 'git commit -m "message"',
      example: "Tu commits apres avoir termine une petite fonctionnalite."
    },
    {
      name: "Branch",
      definition: "Ligne de travail separee pour developper sans casser la branche principale.",
      analogy: "Une route secondaire qui peut rejoindre la route principale plus tard.",
      command: "git switch -c feature",
      example: "Tu crees une branche pour tester une nouvelle page."
    },
    {
      name: "Merge",
      definition: "Fusionner une branche dans la branche actuelle.",
      analogy: "Integrer le travail d'un collegue dans ton dossier principal.",
      command: "git merge nom-branche",
      example: "Depuis main, tu fais git merge feature pour integrer feature."
    },
    {
      name: "Fetch",
      definition: "Recuperer les informations distantes sans modifier ta branche locale.",
      analogy: "Regarder les nouveaux courriers sans les ouvrir sur ton bureau.",
      command: "git fetch origin",
      example: "Tu fetches pour voir si origin/main a avance."
    },
    {
      name: "Pull",
      definition: "Recuperer puis integrer directement les changements distants.",
      analogy: "Prendre le courrier et le classer tout de suite dans ton dossier.",
      command: "git pull origin main",
      example: "Tu pulls le matin pour te synchroniser avec l'equipe."
    },
    {
      name: "Push",
      definition: "Envoyer tes commits locaux vers un depot distant.",
      analogy: "Deposer tes pages terminees dans la bibliotheque commune.",
      command: "git push",
      example: "Apres plusieurs commits, tu pushes vers GitHub."
    },
    {
      name: "Remote",
      definition: "Nom local donne a un depot distant.",
      analogy: "Un raccourci vers une adresse distante.",
      command: "git remote add origin URL",
      example: "origin pointe vers le depot GitHub du projet."
    },
    {
      name: "Origin",
      definition: "Nom courant du depot distant principal.",
      analogy: "Le contact favori de ton projet.",
      command: "git remote -v",
      example: "origin/main est la version distante de main."
    },
    {
      name: "Main / Master",
      definition: "Nom frequent de la branche principale.",
      analogy: "Le tronc principal d'un projet.",
      command: "git branch -M main",
      example: "Tu renommes la branche principale en main avant le premier push."
    },
    {
      name: "Conflit Git",
      definition: "Situation ou Git ne sait pas fusionner automatiquement deux modifications.",
      analogy: "Deux personnes ont edite la meme phrase differemment.",
      command: "git status",
      example: "Tu corriges le fichier, puis tu fais git add fichier.txt."
    },
    {
      name: "Pull request",
      definition: "Demande de revue et de fusion d'une branche sur une plateforme comme GitHub.",
      analogy: "Une proposition de changement avant integration officielle.",
      command: "git push -u origin feature",
      example: "Tu pushes ta branche puis tu ouvres une pull request sur GitHub."
    }
  ]
};

---
status: draft
---

# aidd-handsoff : parcours AIDD pour les non-développeurs

## Target

Une personne non-développeuse, avec le parcours installé sur son poste, fait passer une idée jusqu'à une évolution qu'elle a essayée et sauvegardée (fusionnée quand le projet est sur un serveur), sans lire de code, sans modifier les plugins AIDD existants et sans faire appel à un développeur.

## Hard constraints

- Le parcours est un nouveau plugin de la marketplace AIDD, `aidd-handsoff`. Il est en beta et en dehors des plugins installés par défaut (`recommended: false`), donc un développeur qui installe les plugins recommandés ne le reçoit pas.
- Aucun skill AIDD existant n'est modifié : le parcours appelle leurs skills sans les changer, et le flow des développeurs reste identique. La seule modification hors du nouveau plugin est d'exempter `aidd-handsoff` de la règle SKILL-22 (`aidd-context`, `sibling-plugin.cjs`), comme l'est déjà `aidd-orchestrator`, pour qu'il puisse appeler les skills des autres plugins par leur nom.
- Le plugin suit les règles de `docs/ARCHITECTURE.md` :
  - il appelle un autre plugin par `/plugin:folder` seulement dans ses tables de répartition ;
  - il ne délègue pas sur plus de deux niveaux ;
  - il fournit un contrat pour chaque type de fichier qu'il écrit, dont la fiche.
- Le parcours s'installe pour l'utilisateur seulement (portée user) : rien n'en est commité dans le dépôt d'un projet.
- La première installation se fait en collant un prompt fourni dans Claude, qui installe pour toute la machine, sans rien écrire dans un projet, les plugins AIDD stables (ceux marqués `recommended`) et `aidd-handsoff`, nommés un par un.
- Le poste cible est l'onglet Code de Claude Desktop, qui lit les réglages utilisateur `~/.claude/settings.json`.
- Le parcours compte quatre skills, nommés selon la convention AIDD : `00-start`, `01-think`, `02-build`, `03-status`. Chacun se déclenche par une phrase décrivant l'intention, dans la langue de la personne, sans taper de commande. Quand une commande est affichée, c'est sa forme complète, par exemple `/aidd-handsoff:01-think`.
- Le texte des skills est en anglais, comme le reste d'AIDD. L'IA s'adresse à la personne dans sa langue, avec le lexique commun de cette langue. Le français est fourni en premier.
- Dans les messages adressés à la personne : pas de nom de fichier, pas de code, pas de terme technique hors du lexique, une seule question à la fois, et le vocabulaire du lexique commun (copie de travail, point de sauvegarde, relecture, vérifications automatiques…).
- Lexique commun français de départ :
  - copie de travail (branche)
  - point de sauvegarde (commit)
  - envoyer (push)
  - version principale (main)
  - demande de fusion (merge request ou pull request)
  - fusionner (merge)
  - relecture (review)
  - vérifications automatiques (tests, lint, CI)
  - versionner (mettre sous Git)
- La mémoire métier est le `project-brief.md` de la mémoire AIDD, tenue par `aidd-context` (sections Purpose, Users, Domain language, Business rules). `aidd-handsoff` la remplit et la complète. Il ne crée pas de fichier de mémoire de projet à lui.
- Le profil de la personne est distinct de la mémoire du projet : un fichier dans le dossier utilisateur d'AIDD (`handsoff/profile.md` sous `$AIDD_USER_CONFIG_DIR`, sinon `$XDG_CONFIG_HOME/aidd`, sinon `~/.config/aidd`, comme la CLI), commun à tous ses projets, jamais écrit dans un projet. Il contient deux choses :
  - le mode : `do` (le résultat seulement, comportement par défaut) ou `learn` (le résultat, et comprendre comment il est fait) ;
  - les concepts du lexique déjà expliqués à la personne.
- En mode `learn`, la première fois qu'un concept du lexique se produit vraiment, l'IA donne le mot du lexique, le terme technique entre parenthèses et une explication de deux lignes tirée du lexique ; un seul concept nouveau par message ; ensuite elle emploie le terme technique seul. Les noms de fichier, le code et les commandes restent exclus dans les deux modes.
- Le profil n'est pas dans le dossier Claude : Claude Code y soumet chaque écriture à une approbation, même avec une règle d'autorisation. Le préréglage autorise l'écriture du profil à son emplacement par défaut.
- `00-start` demande le mode une fois par poste, avec le « oui » de la personne pour l'enregistrer. La personne change de mode en le disant (« explique-moi », « arrête d'expliquer ») ; « passe » saute une explication, jamais l'étape. Si la personne redemande ce qu'est un mot (« c'est quoi déjà ? »), l'IA le réexplique à partir du lexique, sans le retirer des concepts vus.
- Le profil règle la manière d'expliquer, jamais ce qui est construit, le « oui » avant chaque changement du projet ni les interdits du préréglage. Sur la manière de construire, la mémoire du projet l'emporte.
- Préréglage de permissions, posé par `00-start` dans les réglages utilisateur :
  - mode par défaut `auto` : Claude ne demande l'autorisation que pour les actions risquées, et le « oui » de la personne sur le fond reste géré par les skills ;
  - interdits dans tous les cas : réécrire un historique déjà partagé (envoi forcé, réécriture d'une branche envoyée), lire les secrets (fichiers d'environnement, clés, identifiants), et envoyer directement sur la version principale sans demande de fusion.
- Rien n'est modifié dans le projet sans le « oui » explicite de la personne, et chaque demande de validation le rappelle.
- La spec et le plan d'une évolution sont ceux d'AIDD et font foi. La fiche que la personne valide en est toujours une traduction régénérée, jamais éditée à la main, et son « oui » valide la spec et la fiche ensemble. Le « oui » est enregistré dans la fiche (statut validée, avec la date). La spec reste en brouillon, ce qui permet toujours de revenir à `01-think`.
- La fiche présente : ce que la personne obtiendra ; les étapes décrites par ce qui devient visible ; ce qui pourrait changer ailleurs dans le projet ; les décisions qui reviennent à la personne, sous forme de questions.
- `00-start` est le point d'entrée de tout projet :
  - sur un dossier vide, il crée le projet en version locale, avec une stack choisie par l'IA pour être simple à faire tourner sur le poste, et la justifie en mots simples ;
  - sur un projet existant, il explique à quoi il sert, ce qu'il sait faire et comment le lancer ;
  - dans les deux cas, il met en place les réglages de permissions s'ils manquent, demande le mode si le profil manque, crée l'espace de travail et la mémoire AIDD du projet s'ils manquent, et initialise ou complète la mémoire métier (vocabulaire, utilisateurs, règles du domaine) en mots simples, dans `project-brief.md`.
- `01-think` réunit en une seule boucle le brainstorm, la spec et le plan d'AIDD, et ne s'arrête que sur une fiche validée.
- `02-build` part d'une fiche validée et enchaîne lui-même les skills AIDD dans cet ordre : construire, vérifier, essayer, relire, sauvegarder. Il n'appelle pas l'orchestrateur `01-sdlc`, qui refait le plan à partir du contrat.
- Avant de construire, `02-build` place l'évolution sur une copie de travail neuve, partant de la version principale à jour. Les modifications non sauvegardées sont mises de côté ou font l'objet d'une question, jamais perdues.
- Si le projet n'est pas versionné, `02-build` active le versionnement en local d'office, sans serveur, et le dit en mots simples.
- L'essai se fait sur le poste de la personne, avec un jeu de démo construit avec elle :
  - l'IA prépare elle-même l'environnement nécessaire ;
  - si une installation demande des droits d'administrateur, l'IA rédige le mail à la DSI au lieu de forcer l'installation ;
  - une fois trouvée, la procédure de lancement est enregistrée dans la mémoire du projet ;
  - si l'essai change l'idée, le parcours repart de `01-think` sans perdre le travail fait.
- Sur un projet local, sans serveur, `02-build` fusionne la copie de travail dans la version principale après le « oui » de la personne, pour que le changement suivant parte d'une version qui contient le précédent.
- Sur un projet hébergé sur GitHub ou GitLab, la personne va jusqu'à la fusion. L'outil de l'hébergeur (`gh` ou `glab`) doit être installé et connecté : sinon, l'IA guide la personne ou rédige le mail à la DSI. Si une règle du dépôt bloque la fusion (branche protégée, approbation obligatoire), l'IA explique qui doit approuver, prépare le message de demande et s'arrête, la demande de fusion restant ouverte.
- Chaque commande, au démarrage, résume l'état de l'évolution en cours (laquelle, quelle étape, prochaine action) et reprend là où le travail s'était arrêté. `03-status` donne ce même résumé à la demande.
- Au démarrage de chaque skill du parcours, l'IA vérifie que Node 22.12 ou plus récent et Git sont présents et que les plugins AIDD installés viennent de la même version de la marketplace que lui. Sinon, il s'arrête et explique quoi faire en mots simples.
- Quand l'IA juge qu'elle tourne en rond sur un problème, elle propose de passer la main à un développeur et prépare un message de contexte. C'est la personne qui décide de l'envoyer.

## Non-goals

- Le déploiement et la mise en production. Pour un projet exposé à l'extérieur, la personne s'arrête au POC, et l'organisation de la reprise par un développeur se décide en interne, hors du framework.
- Une commande dédiée pour revenir en arrière. La personne le demande en langage courant.
- Une commande `expliquer`. Le mode `learn` passe par les règles de ton.
- Une commande de passation à un développeur. La spec, le plan, la fiche et les mémoires suffisent.
- L'essai via un environnement de prévisualisation sur serveur, et le recours au plugin AIDD de recette (aidd-qa, en preview).
- Les plugins AIDD qui ne sont pas stables (aidd-ui, aidd-telemetry, aidd-qa).
- La publication du projet sur un serveur à sa création.
- Cowork et la CLI : le parcours n'est conçu et vérifié que pour l'onglet Code de Claude Desktop.
- Un seuil chiffré d'échecs avant de proposer de passer la main.

## Done-when

- Sur un poste équipé de Node, la personne colle le prompt d'installation : les plugins AIDD stables et le plugin du parcours sont installés, aucun fichier n'est écrit dans un projet, et l'IA lui dit en mots simples de lancer `00-start`.
- Sur un poste sans Node, le prompt d'installation s'arrête avant d'installer quoi que ce soit et présente un mail prêt à envoyer à la DSI.
- Sur un dossier vide, `00-start` produit une application versionnée en local, dont la personne voit la page d'accueil tourner sur son poste. La mémoire métier contient le vocabulaire donné pendant l'échange.
- Sur un projet existant, `00-start` donne en mots simples à quoi sert le projet et comment le lancer, sans modifier de code.
- La personne écrit « j'ai une idée… » sans taper de commande : la boucle de `01-think` démarre et se termine sur une fiche. La spec et le plan AIDD correspondants passent les contrôles d'AIDD sans erreur.
- Dans aucun message adressé à la personne pendant `01-think` et `02-build` on ne trouve de nom de fichier, de code ou de terme technique hors du lexique, et tous sont dans la langue de la personne.
- Tant que la personne n'a pas dit « oui », `02-build` refuse de démarrer et le projet reste inchangé.
- Si la personne lance `02-build` pendant qu'une autre évolution est en cours sur sa copie de travail, la nouvelle évolution part quand même de la version principale à jour, et l'évolution précédente reste intacte.
- Sur un projet non versionné, `02-build` active le versionnement local, et les contrôles d'AIDD sur l'exécution du plan passent sans valeur inventée.
- Sur un projet hébergé dont la branche principale exige une approbation, `02-build` s'arrête avant la fusion. La demande de fusion reste ouverte, et la personne a sous les yeux le nom de qui doit approuver ainsi qu'un message prêt à envoyer.
- Après une coupure, `03-status` nomme l'évolution en cours, l'étape atteinte et la prochaine action.
- Sans profil, les messages de `00-start`, `01-think` et `02-build` ne contiennent aucun terme technique, comme avant l'ajout du profil.
- En mode `learn`, un concept est expliqué la première fois qu'il se produit, noté dans le profil, puis nommé par son terme technique sans nouvelle explication, y compris dans une session suivante ou un autre projet. `03-status` dit combien de concepts la personne a vus.
- Aucun fichier du profil n'est écrit dans un projet.
- Si les plugins AIDD installés ne viennent pas de la même version de la marketplace qu'`aidd-handsoff`, le parcours refuse de démarrer et dit quoi mettre à jour.
- Après `00-start`, les réglages utilisateur interdisent l'envoi forcé, la lecture des secrets et l'envoi direct sur la version principale. Une demande de la personne qui y mènerait est refusée et expliquée en mots simples.
- Un développeur qui installe AIDD avec `--plugins recommended` ne reçoit pas `aidd-handsoff`.
- La fiche passe le contrat fourni par le plugin, et une fiche incomplète est refusée par la vérification de fin de session.
- Les contrôles du dépôt AIDD (`node scripts/check/run.cjs`) passent avec le nouveau plugin.
- Sur la même évolution, un développeur qui lance les skills AIDD habituels retrouve une spec, un plan et un historique AIDD standards.

## Open Questions

- TBD: Les mainteneurs d'AIDD acceptent-ils un plugin défini par son public plutôt que par son sujet, alors que `docs/ARCHITECTURE.md` range les plugins par sujet ? On planifie en attendant leur réponse. En cas de refus, le plugin sort de la marketplace AIDD, et la vérification de compatibilité porte de nouveau sur une liste de versions supportées.

## Stakeholders

- Decider: porteur du parcours non-dev, avec l'accord des mainteneurs d'AIDD
- Owner: à désigner
- Consumer: personnes non-développeuses utilisant Claude Desktop ; développeurs qui reprennent un POC

## Context

- Brainstorm et décisions : `/home/user/brainstorm-aidd-non-devs.md`
- Constats dans le code d'AIDD 5.15.0 : ce qui dépend de Git (règle IMPLEMENT-05, `aidd-dev:02-implement` et `aidd-vcs:*`), l'absence de skill de fusion, et le fait que `aidd setup --global` n'écrit rien dans le projet (`cli/README.md:35`).

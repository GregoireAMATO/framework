# aidd-handsoff : fiche technique

Cette fiche s'adresse à un développeur ou à un mainteneur d'AIDD qui relit le plugin. Elle décrit ce que font les fichiers de `plugins/aidd-handsoff/` tels qu'ils sont dans la branche, et cite le fichier qui porte chaque mécanisme. La cible et les contraintes sont dans [`spec.md`](./spec.md), les décisions dans [`plan.md`](./plan.md), les preuves dans [`run.md`](./run.md).

## Ce que fait le plugin, et pour qui

`aidd-handsoff` est un parcours guidé pour une personne qui ne code pas et qui travaille dans l'onglet Code de Claude Desktop. Elle décrit une idée dans sa langue, valide une fiche écrite en mots simples, puis obtient une évolution construite, vérifiée, essayée sur son poste, relue, sauvegardée et fusionnée. Elle ne lit ni code, ni nom de fichier, ni commande.

Le plugin n'apporte aucune capacité de développement nouvelle. Il enchaîne les skills des plugins AIDD stables et traduit leurs échanges en mots simples. La spec, le plan et l'historique produits sont ceux d'AIDD : un développeur qui reprend le projet les retrouve à leur place habituelle.

Il est en beta et hors du chemin recommandé : `metadata.recommended` vaut `false` dans `.claude-plugin/marketplace.json`, donc `--plugins recommended` ne l'installe pas. Sa description (`plugins/aidd-handsoff/.claude-plugin/plugin.json`) demande explicitement de ne pas l'utiliser pour un flux de développeur.

## Les quatre skills et leur enchaînement

| Skill | Rôle | Actions |
| --- | --- | --- |
| `00-start` | ouvrir un projet neuf ou existant, poser les réglages, demander le mode, remplir la mémoire métier | `plugins/aidd-handsoff/skills/00-start/actions/` |
| `01-think` | idée, puis brainstorm, spec et plan AIDD, puis une fiche `overview.md` que la personne valide | `plugins/aidd-handsoff/skills/01-think/actions/` |
| `02-build` | fiche validée, puis branche, construction, vérifications, essai, relecture, sauvegarde, fusion | `plugins/aidd-handsoff/skills/02-build/actions/` |
| `03-status` | dire où en est le travail, sans rien écrire | `plugins/aidd-handsoff/skills/03-status/actions/01-tell.md` |

```mermaid
flowchart TD
  idea(["La personne décrit un projet ou une idée"]) --> check{"Node, git, plugins AIDD d'une même version ?"}
  check -->|"non"| mail(["Arrêt : quoi mettre à jour, ou mail à la DSI"])
  check -->|"oui"| start["00-start : réglages, mode, projet neuf ou existant, mémoire métier"]
  start --> think["01-think : brainstorm, spec, plan"]
  think --> overview["Fiche overview.md, jugée par son contrat"]
  overview --> yes{"Oui explicite de la personne ?"}
  yes -->|"l'idée change"| think
  yes -->|"un détail à corriger"| overview
  yes -->|"oui"| prepare["02-build : branche neuve depuis la version principale à jour"]
  prepare --> build["Construire le plan"]
  build --> verify["Vérifier : plan tenu, tests"]
  verify -->|"une vérification échoue"| build
  verify --> try["Essai sur le poste, avec un jeu de démo"]
  try -->|"un détail à corriger"| build
  try -->|"l'idée change"| think
  try --> review["Relecture"]
  review -->|"un constat à corriger"| build
  review --> save["Sauvegarder"]
  save --> hosted{"Projet hébergé ?"}
  hosted -->|"non, et oui de la personne"| local(["Fusion locale dans la version principale"])
  hosted -->|"oui"| request["Envoi de la branche, demande de fusion en brouillon"]
  request --> rules{"Une règle du dépôt bloque ?"}
  rules -->|"oui"| waiting(["Arrêt : qui doit approuver, message prêt, demande laissée ouverte"])
  rules -->|"non, et oui de la personne"| merged(["Fusionnée"])
  status["03-status : évolution en cours, étape atteinte, prochaine action"] -.->|"lit seulement"| overview
```

Les routeurs sont les quatre `SKILL.md` ; chacun porte son propre flowchart, et chaque boîte y est un fichier d'action. `00-start` enchaîne `01-check.md`, `02-settings.md`, `03-profile.md`, puis `04-new-project.md` sur un dossier sans fichier visible ou `05-existing-project.md` sinon, et finit par `06-business-memory.md`.

## Sous le capot

### Déclenchement par la description

Aucune commande n'est à taper. Chaque skill se charge à partir de la `description` de son `SKILL.md`, écrite comme une intention ("when they want to start", "when they describe a change", "when they ask to build it", "when they ask where they are"). Le README du plugin (`plugins/aidd-handsoff/README.md`) donne une phrase type par skill. La forme `/aidd-handsoff:<skill>` reste disponible. La source de ce comportement de l'hôte est citée dans `plan.md`, table External sources.

### Les providers appelés dans les autres plugins

Le plugin nomme les skills qu'il appelle, par `/plugin:skill`, dans le `references/providers.md` de chaque skill, et nulle part ailleurs. `03-status` n'en a pas : il ne fait que lire.

| Skill | Étape | Provider | Source |
| --- | --- | --- | --- |
| `00-start` | créer ou compléter la mémoire et `project-brief.md` | `/aidd-context:02-project-memory` | `plugins/aidd-handsoff/skills/00-start/references/providers.md` |
| `00-start` | versionner un dossier, en local | `/aidd-vcs:00-repo-init` | idem |
| `01-think` | explorer l'idée | `/aidd-refine:01-brainstorm` | `plugins/aidd-handsoff/skills/01-think/references/providers.md` |
| `01-think` | écrire la spec | `/aidd-pm:04-spec` | idem |
| `01-think` | écrire le plan | `/aidd-dev:01-plan` | idem |
| `02-build` | versionner un dossier, en local | `/aidd-vcs:00-repo-init` | `plugins/aidd-handsoff/skills/02-build/references/providers.md` |
| `02-build` | construire le plan | `/aidd-dev:02-implement` | idem |
| `02-build` | vérifier le résultat contre le plan | `/aidd-dev:03-assert` | idem |
| `02-build` | lancer et étendre les tests | `/aidd-dev:06-test` | idem |
| `02-build` | relire | `/aidd-dev:05-review` | idem |
| `02-build` | point de sauvegarde | `/aidd-vcs:01-commit` | idem |
| `02-build` | ouvrir la demande de fusion | `/aidd-vcs:02-pull-request` | idem |

Nommer un skill d'un autre plugin est interdit par la règle SKILL-22. `aidd-handsoff` en est exempté au même titre que `aidd-orchestrator`, par la liste `SEQUENCERS` de `plugins/aidd-context/skills/04-skill-generate/scripts/custom/sibling-plugin.cjs`. C'est la seule modification faite hors du plugin, avec sa copie générée sous `plugins/aidd-context/hooks/lib/contracts/`. `02-build` n'appelle pas l'orchestrateur `01-sdlc` : il séquence lui-même, parce que `01-sdlc` refait le plan (décision dans `plan.md`).

### Le contrat de la fiche et le hook de fin de tour

La fiche est un nouveau type de fichier, `overview.md`, écrit dans le dossier de la feature à côté de `spec.md` et `plan.md`. `04-translate.md` la réécrit en entier à partir de la spec et du plan, depuis `plugins/aidd-handsoff/skills/01-think/assets/overview-template.md` ; elle n'est jamais éditée à la main. Son front matter porte `status` (`draft` ou `approved`) et `approved` (`none` ou la date du oui).

Le contrat est `plugins/aidd-handsoff/skills/01-think/scripts/contract.json`, de portée `aidd_docs/tasks/**/overview.md` :

| Règle | Vérifie |
| --- | --- |
| OVERVIEW-01 | la structure du template ; les sections "What may change elsewhere" et "Your decisions" sont optionnelles ; `status` vaut `draft` ou `approved` |
| OVERVIEW-02 | aucun backtick, donc aucun code |
| OVERVIEW-03 | aucun chemin ni nom de fichier (expression régulière sur les chemins et les extensions courantes) |
| OVERVIEW-04 | une fiche `approved` porte une date `YYYY-MM-DD`, une fiche `draft` porte `none` (`scripts/custom/approval.cjs` du même skill) |

Il est appliqué à deux moments :

- Par le skill : `04-translate.md` et `05-approve.md` lancent `scripts/validate-overview.cjs`, corrigent et relancent ; `04-translate.md` s'arrête après trois passes et montre ce qui reste.
- Par l'hôte : `plugins/aidd-handsoff/hooks/hooks.json` déclare trois entrées sur `hooks/artifacts.cjs`. `start` (SessionStart) note une heure de référence, `mark` (PostToolUse sur les écritures et le shell) note les fichiers qu'un contrat réclame, `check` (Stop) juge ces fichiers et rend la main au modèle une fois par tour avec les constats, par `host.continueTurn`. Une fiche hors contrat écrite pendant le tour est donc renvoyée à corriger avant la fin du tour.

`hooks/artifacts.cjs`, `hooks/lib/host.cjs` et `hooks/lib/contracts/` sont générés par `node scripts/check/engine/sync.cjs` et ne s'éditent pas à la main ; les règles de ces hooks sont dans `docs/ARCHITECTURE.md`, section Hooks. Les tests du contrat sont dans `scripts/__tests__/check/overview-contract.test.js`, puisqu'un plugin ne contient pas de tests.

Le oui de la personne vit dans la fiche, pas dans la spec. La spec reste `draft` (`02-frame.md` la remet en brouillon si besoin), ce qui laisse toujours revenir à `01-think`. `05-approve.md` n'accepte qu'un oui explicite, puis répond `approve` à la question d'approbation du plan. `02-build` refuse de démarrer tant que le statut de la fiche la plus récente n'est pas `approved` (`plugins/aidd-handsoff/skills/02-build/actions/01-prepare.md`, étape 2).

### Le préréglage de permissions

Un manifeste de plugin ne porte pas de permissions (`plan.md`, External sources). `00-start` fusionne donc `plugins/aidd-handsoff/skills/00-start/assets/settings-preset.json` dans les réglages utilisateur de Claude (`settings.json` sous `$CLAUDE_CONFIG_DIR`, sinon `~/.claude/`), après un oui, en gardant toute clé et toute règle déjà présentes, puis relit le fichier (`plugins/aidd-handsoff/skills/00-start/actions/02-settings.md`). Si la personne refuse, rien n'est écrit.

| Clé | Valeur | Effet |
| --- | --- | --- |
| `defaultMode` | `auto` | Claude ne demande l'autorisation que pour les actions risquées ; le oui sur le fond reste demandé par les skills |
| `allow` | `Write` et `Edit` sur `~/.config/aidd/handsoff/**` | le profil s'écrit sans demande d'approbation, à son emplacement par défaut |
| `deny` | `git push --force*`, `git push -f*`, `git push * --force*`, `git push * -f*`, `git push * +*` | aucun envoi forcé, quelle que soit sa forme (option avant ou après la cible, ou refspec préfixée par `+`) |
| `deny` | `git push * main`, `git push * *:main`, `git push * HEAD:main*`, `git push * master`, `git push * *:master`, `git push * HEAD:master*` | aucun envoi direct sur la version principale |
| `deny` | `Read` sur `.env`, `.env.*`, `*.pem`, `*.key`, `id_rsa`, `id_ed25519` et leurs variantes, à toute profondeur, et sur `~/.ssh/**` | aucune lecture de secrets |

Le comportement observé de ces règles (lecture d'un `.env`, envoi forcé et envoi sur `main` refusés, envoi d'une branche de feature autorisé) est dans `run.md`, tâche 2.3.

### Branches et fusion dans 02-build

- Départ (`plugins/aidd-handsoff/skills/02-build/actions/01-prepare.md`) : un dossier sans `.git` est versionné en local par le provider. Les modifications non sauvegardées sont mises de côté par `git stash push -u`, sauf celles sous `aidd_docs/` et le bloc mémoire de `CLAUDE.md` ou `AGENTS.md`. Le skill bascule sur la version principale, la met à jour depuis `origin` s'il existe, puis crée la branche, nommée selon les conventions de la mémoire du projet, sinon `feat/` suivi du slug du dossier de la feature. Le dossier de la feature et la mémoire forment le premier commit de la branche, pour que toute session suivante les retrouve.
- Boucles : une vérification qui échoue, un détail après l'essai ou un constat de relecture renvoient à la construction. Si l'essai change l'idée, l'application est arrêtée, la branche est gardée et la main passe à `01-think` (`04-try.md`).
- Projet local (`06-save.md`) : sans `origin`, après le oui, le skill bascule sur la version principale et fait `git merge --no-ff` de la branche. Sans oui, la branche reste à part.
- Projet hébergé (`06-save.md`, `07-merge.md`) : la branche est envoyée, puis le provider ouvre une demande de fusion en brouillon. Après le oui, elle est marquée prête, les vérifications automatiques sont attendues, puis `plugins/aidd-handsoff/skills/02-build/references/merge.md` donne la commande par hôte : `gh pr merge <number> --merge` pour GitHub, `glab mr merge <number>` pour GitLab, et la façon de lire qui doit approuver.
- Arrêt sur règle : si une approbation ou une protection manque, le skill nomme qui doit approuver, rédige le message de demande, laisse la demande de fusion ouverte et s'arrête. Tout autre refus de l'hôte est cité et arrête le parcours.

### La vérification d'entrée

Chaque skill commence par `references/entry-check.md` (copie par skill, par exemple `plugins/aidd-handsoff/skills/00-start/references/entry-check.md`) :

| Besoin | Lu avec | En cas d'échec |
| --- | --- | --- |
| Node 22.12 ou plus récent | `node --version` | arrêt avant tout changement, mail à la DSI depuis `assets/it-request-template.md` |
| git | `git --version` | idem |
| Les six plugins stables (`aidd-context`, `aidd-dev`, `aidd-vcs`, `aidd-pm`, `aidd-orchestrator`, `aidd-refine`) installés et actifs | `claude plugin list --json`, sinon `installed_plugins.json` | arrêt, plugins à mettre à jour nommés en mots simples |
| Une seule version de la marketplace | le `gitCommitSha` de chaque entrée `aidd-*@aidd-framework`, comparé à celui d'`aidd-handsoff` | idem ; sans sha enregistré, repli sur les versions majeures listées dans le fichier |
| `gh` ou `glab` connecté, pour un projet hébergé seulement | `gh auth status` ou `glab auth status`, l'hôte étant lu sur `origin` | arrêt avant tout envoi, connexion guidée ou mail si l'installation demande des droits d'administrateur |

`00-start`, `01-think` et `02-build` s'arrêtent sur un échec. `03-status` dit seulement ce qui manque et continue (`01-tell.md`, étape 1).

### Le profil et le mode learn

Le profil est ce que le parcours retient de la personne d'un projet à l'autre. Tout est dans `references/profile.md` (par exemple `plugins/aidd-handsoff/skills/00-start/references/profile.md`).

- Emplacement : `handsoff/profile.md` dans le dossier utilisateur d'AIDD, soit `$AIDD_USER_CONFIG_DIR`, sinon `$XDG_CONFIG_HOME/aidd`, sinon `~/.config/aidd`. C'est la résolution de la CLI (`cli/src/composition/user-config-dir.ts`). Il n'est jamais écrit dans un projet ni commité.
- Pourquoi pas le dossier de Claude : Claude Code soumet chaque écriture sous `~/.claude` à une approbation, même avec une règle `allow`. Chaque concept noté aurait donc interrompu la personne.
- Forme : un titre `# Profile`, une section `## Mode` contenant `do` ou `learn`, une section `## Concepts seen` listant les concepts déjà expliqués, un par ligne, par leur clé : la première colonne du lexique, jamais montrée à la personne. Un fichier absent ou un mode inconnu se lit comme `do`.
- Création : `plugins/aidd-handsoff/skills/00-start/actions/03-profile.md` pose une seule question, une fois par poste, et n'écrit qu'après un oui. En mode `learn`, ce oui couvre aussi la note de chaque concept expliqué. Sans oui, la conversation utilise `do` et rien n'est écrit.
- Mode `do` (défaut) : seuls les mots du lexique, aucune explication.
- Mode `learn` (`references/tone.md`, section Learn mode) : la première fois qu'un concept du lexique se produit vraiment et n'est pas dans les concepts vus, Claude donne le mot du lexique, le mot du développeur entre parenthèses (colonne « Developer's word », par exemple `git` ou `commit`), puis l'explication de `references/lexicon.md`, en deux lignes. Un seul concept nouveau par message. La clé du concept est ensuite ajoutée aux concepts vus, et le mot du développeur est employé seul. Si la personne redemande ce qu'est un mot, Claude le réexplique à partir du lexique, sans le retirer des concepts vus (règle « Remind on request »). Les noms de fichier, le code et les commandes restent exclus dans les deux modes.
- Changement : "explique-moi" passe en `learn`, un arrêt durable repasse en `do`, "passe" saute l'explication de l'étape en cours et jamais l'étape. Seuls le mode et les concepts vus sont écrits, et un concept vu n'est jamais retiré.
- `03-status` ne fait que lire : en mode `learn`, il ajoute une ligne donnant le nombre de concepts vus sur le total et celui que la prochaine action apportera, sans rien expliquer de nouveau ni rien écrire.
- Ce que le profil ne change jamais : ce qui est construit, le oui avant chaque changement du projet, une règle du préréglage. Sur la manière de construire, la mémoire du projet l'emporte.

Le lexique (`references/lexicon.md`) donne pour chaque terme technique le mot à employer en français, le mot du développeur et son explication pour le mode `learn` ; pour une autre langue, les colonnes françaises sont traduites en gardant un seul mot par terme.

### Les références partagées et leur test

Un skill ne lie rien hors de son dossier (`docs/ARCHITECTURE.md`, règles d'indépendance). `tone.md`, `lexicon.md` et `profile.md` sont donc copiés dans le `references/` de chacun des quatre skills. `scripts/__tests__/check/handsoff-shared-references.test.js` échoue si une copie manque ou diffère : modifier une de ces références, c'est modifier les quatre copies.

`entry-check.md` et `assets/it-request-template.md` sont copiés de la même façon et sont identiques aujourd'hui, mais ce test ne les couvre pas.

## Les garde-fous

| Garde-fou | Porté par |
| --- | --- |
| Rien ne change dans le projet, les réglages ou le profil sans le oui de la personne | règles transversales de `plugins/aidd-handsoff/skills/00-start/SKILL.md` ; chaque demande de validation le rappelle (`references/tone.md`, règle "Recall the yes") |
| Aucune construction sans fiche validée | `02-build`, `actions/01-prepare.md`, étape 2 ; contrat OVERVIEW-04 |
| Seul un oui explicite vaut validation, jamais un silence ni une question | `plugins/aidd-handsoff/skills/01-think/actions/05-approve.md`, Rules |
| Jamais de travail direct sur la version principale | règles transversales de `plugins/aidd-handsoff/skills/02-build/SKILL.md` ; branche neuve à chaque évolution |
| Jamais d'envoi de la version principale ni d'envoi forcé | `02-build`, `actions/06-save.md`, Rules ; règles `deny` du préréglage |
| Jamais de contournement d'une règle du dépôt : pas de fusion admin, pas de force, pas de changement de protection | `plugins/aidd-handsoff/skills/02-build/references/merge.md` |
| Aucune lecture de secrets | règles `deny` du préréglage |
| Jamais de règle existante de la personne retirée ou affaiblie | `00-start`, `actions/02-settings.md`, Rules |
| Jamais de publication sur un serveur à la création du projet | `00-start`, `actions/04-new-project.md`, Rules |
| Un projet existant est expliqué sans être modifié | `00-start`, `actions/05-existing-project.md` : `git status` vérifie que seuls des fichiers de mémoire ont changé |
| Une installation qui demande des droits d'administrateur n'est pas forcée | `02-build`, `actions/04-try.md` : mail à la DSI |
| L'aide d'un développeur est proposée, jamais envoyée d'office | `plugins/aidd-handsoff/skills/02-build/references/handover.md` |
| Une étape qui touche la connexion, le paiement ou des données personnelles est signalée comme relisible par un développeur | `01-think`, `actions/04-translate.md` |

## Limites connues

Du README du plugin :

- Conçu pour l'onglet Code de Claude Desktop seulement, pas pour Cowork.
- Le préréglage ne peut pas refuser un `git push` nu tapé depuis la branche principale : aucune règle `deny` ne l'exprime. `02-build` ne travaille jamais sur cette branche.
- Le préréglage n'autorise l'écriture du profil qu'à l'emplacement par défaut. Avec `AIDD_USER_CONFIG_DIR` ou `XDG_CONFIG_HOME` défini, chaque mise à jour du profil demande une approbation.

De `run.md`, lignes "Left" :

- Les vérifications en conditions réelles ont tourné sans interface, avec `claude -p --plugin-dir`, pas dans l'onglet Code de Claude Desktop.
- Ne sont pas testés : le prompt d'installation, la présence de `claude` sur le `PATH` sous Desktop, la fusion des réglages sur un vrai poste, les fusions GitHub et GitLab et les arrêts sur protection, et un second outil au sens de la règle 6 de `CONTRIBUTING.md`.
- Le profil et le mode `learn` ont tourné en headless seulement (Run 2) : question du premier lancement, profil écrit, deux concepts expliqués un par message puis notés, compte relu par `03-status` dans une nouvelle session. "passe" et le changement de mode en le disant n'ont pas été essayés.

De la spec et du plan :

- Hors périmètre : déploiement, retour en arrière par commande dédiée, prévisualisation sur serveur, plugins non stables (`spec.md`, Non-goals).
- Question ouverte : un plugin défini par son public, alors que `docs/ARCHITECTURE.md` range les plugins par sujet, attend l'accord des mainteneurs (`spec.md`, Open Questions).
- `/aidd-vcs:00-repo-init`, dont dépend le versionnement local, est marqué expérimental ; c'est accepté (`plan.md`, Impact).

## Installer et essayer

Pour une personne qui ne code pas : coller le prompt d'installation de `plugins/aidd-handsoff/README.md`, section Install prompt, dans une nouvelle conversation de l'onglet Code. Il vérifie Node et Git, lance `npx @ai-driven-dev/cli@latest setup --global --ide claude` avec les six plugins stables et `aidd-handsoff` nommés un par un, puis `doctor --global`. Il n'écrit rien dans un projet.

Pour un relecteur, les deux voies utilisées pendant le run (`run.md`) :

- Installer depuis la marketplace dans une configuration isolée : `claude plugin marketplace add`, puis `plugin install aidd-handsoff@aidd-framework` (tâche 1.1).
- Lancer les skills sans interface avec `claude -p --plugin-dir` (ligne "Left" du Run 1).

Parcours d'essai, avec les phrases du README :

1. Dans un dossier vide, "Je veux créer une application de…" : `00-start` propose les réglages, demande le mode, crée une application versionnée en local et remplit `project-brief.md`.
2. "J'ai une idée…" : `01-think` s'achève sur une fiche `overview.md` validée dans `aidd_docs/tasks/`.
3. "Vas-y, construis-le" : `02-build` va jusqu'à la fusion locale, ou jusqu'à la demande de fusion sur un projet hébergé.
4. "Où j'en suis ?" : `03-status` répond en trois lignes.

Vérifications du dépôt pour ce plugin :

```sh
node scripts/check/run.cjs
node --test scripts/__tests__/check/handsoff-shared-references.test.js
node --test scripts/__tests__/check/overview-contract.test.js
node plugins/aidd-handsoff/skills/01-think/scripts/validate-overview.cjs <overview.md>
```

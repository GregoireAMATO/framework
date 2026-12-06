← [aidd-framework](../../README.md)

# aidd-handsoff

A guided path for non-developers.

| | |
| --- | --- |
| Status | beta, off the recommended path |
| Install | paste the prompt below into Claude Desktop's Code tab |
| Start with | describe your project, or `/aidd-handsoff:00-start` |
| Skills, agents, hooks | [Catalog](../../docs/CATALOG.md#-aidd-handsoff) |

## Skills

| Say something like | Skill |
| --- | --- |
| "Je veux créer une application de…" or "Explique-moi ce projet" | `00-start` |
| "J'ai une idée…" | `01-think` |
| "Vas-y, construis-le" | `02-build` |
| "Où j'en suis ?" | `03-status` |

## Two modes

`00-start` asks once per computer whether the person wants only the result (`do`, the default) or also to understand how it is made (`learn`). In learn mode, each concept of the lexicon is explained once, the first time it happens, then named by its real word; `03-status` tells how many they have seen. The choice and the concepts seen live in the person's AIDD user folder (`~/.config/aidd` by default), never in a project, and the person changes mode by saying so. The mode changes how Claude explains, never what it builds or the yes it asks for.

## What it writes

| Where | What | When |
| --- | --- | --- |
| Claude user settings | the permission preset: `auto` mode, the profile writable, force pushes, pushes to the main branch and secret reads denied | once, after a yes in `00-start` |
| AIDD user folder | the profile: the mode and the concepts seen | after a yes in `00-start`, then as concepts are explained |
| The project | its memory, a spec, a plan, the overview the person approves, and the change on its own branch | after a yes to each change |

It needs Node, git and the six stable AIDD plugins, all from one marketplace release; each skill checks this first.

## Install prompt

Paste this into a new conversation in Claude Desktop's Code tab. It installs AIDD for the whole computer and writes nothing in a project.

```text
Installe-moi le parcours AIDD pour non-développeurs, pour tous mes projets.
1. Vérifie que Node 22.12 ou plus récent et Git sont installés. S'il manque l'un des deux, arrête-toi et rédige-moi un mail à la DSI pour demander son installation.
2. Lance : npx @ai-driven-dev/cli@latest setup --global --ide claude --plugins aidd-context,aidd-dev,aidd-vcs,aidd-pm,aidd-orchestrator,aidd-refine,aidd-handsoff --yes
3. Vérifie avec : npx @ai-driven-dev/cli@latest doctor --global
4. Si la commande claude est introuvable et que les plugins ne sont pas activés, dis-moi de taper dans cette conversation : /plugin marketplace add ai-driven-dev/framework, puis /plugin install pour chacun des sept plugins.
5. Explique-moi en mots simples ce que tu as installé, puis dis-moi de lancer 00-start, pour créer un projet ou découvrir un projet existant.
Ne modifie aucun projet pendant cette installation.
```

## Limits

- Built for Claude Desktop's Code tab only, not Cowork.
- Tried headless with `claude -p` only: the Code tab, the install prompt and hosted merges are untried live; in learn mode, "passe" and changing mode by saying so are untried.
- The permission preset cannot refuse a bare `git push` typed while on the main branch; `02-build` never works there.
- The preset allows writing the profile in the default AIDD user folder only; with `AIDD_USER_CONFIG_DIR` or `XDG_CONFIG_HOME` set, each update of the profile asks for approval.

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
| "I want to create an app for…" or "Explain this project to me" | `00-start` |
| "I have an idea…" | `01-think` |
| "Go ahead, build it" | `02-build` |
| "Where am I?" | `03-status` |

Say it in your own language: Claude answers in the language of your last message.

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

Paste this into a new conversation in Claude Desktop's Code tab, after changing its last line to your language. It installs AIDD for the whole computer and writes nothing in a project.

```text
Install the AIDD guided path for non-developers, for all my projects.
1. Check that Node 22.12 or later and Git are installed. If either is missing, stop and draft an email to my IT department asking them to install it.
2. Run: npx @ai-driven-dev/cli@latest setup --global --ide claude --plugins aidd-context,aidd-dev,aidd-vcs,aidd-pm,aidd-orchestrator,aidd-refine,aidd-handsoff --yes
3. Check with: npx @ai-driven-dev/cli@latest doctor --global
4. If the claude command cannot be found and the plugins are not enabled, tell me to type in this conversation: /plugin marketplace add ai-driven-dev/framework, then /plugin install for each of the seven plugins.
5. Explain in plain words what you installed, then tell me to run 00-start, to create a project or discover an existing one.
Do not change any project during this installation.
Speak to me in English.
```

## Limits

- Built for Claude Desktop's Code tab only, not Cowork.
- Tried headless with `claude -p` only: the Code tab, the install prompt and hosted merges are untried live; in learn mode, "skip" and changing mode by saying so are untried.
- The permission preset cannot refuse a bare `git push` typed while on the main branch; `02-build` never works there.
- The preset allows writing the profile in the default AIDD user folder only; with `AIDD_USER_CONFIG_DIR` or `XDG_CONFIG_HOME` set, each update of the profile asks for approval.

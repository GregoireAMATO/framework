---
status: pending
---

# Instruction: Start skill, new or existing project

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
└── plugins/
    └── aidd-hands-off/
        ├── .claude-plugin/
        │   └── plugin.json                       ✏️ skills gains 00-start
        └── skills/
            └── 00-start/
                ├── SKILL.md                      ✅ router; description triggers on plain-language project requests
                ├── actions/
                │   ├── 01-check.md               ✅ entry check, status summary
                │   ├── 02-settings.md            ✅ permission preset merged into user settings, after a yes
                │   ├── 03-new-project.md         ✅ stack choice explained, local git, first run
                │   ├── 04-existing-project.md    ✅ purpose, features, how to run; nothing changed
                │   └── 05-business-memory.md     ✅ create project memory if missing, fill or complete project-brief.md
                ├── assets/
                │   ├── settings-preset.json      ✅ defaultMode auto; deny force push, secret reads, push to main
                │   └── it-request-template.md    ✅ the mail to the IT department
                └── references/
                    ├── entry-check.md            ✅ Node 22.12+, git, gh or glab when hosted, AIDD plugins from the same marketplace version
                    ├── lexicon.md                ✅ French lexicon, other languages appended
                    ├── tone.md                   ✅ no file, no code, one question at a time, nothing changes without a yes
                    └── providers.md              ✅ dispatch: aidd-context:02-project-memory, aidd-vcs:00-repo-init
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| --- | --- | --- | --- |
| Setup | a workstation with Node 22.12, git and the stable AIDD plugins | ready | system |
| Happy path | in an empty folder, "je veux créer une appli de suivi de stock", no command typed | the skill loads; a locally versioned app runs, its home page opens, `project-brief.md` holds the given words | system |
| Happy path | in an existing project, "explique-moi ce projet" | plain-language purpose and how to run it; `git status` clean | system |
| Edge case | Node or git missing | stops before any change, shows a ready-to-send IT mail | system |
| Edge case | AIDD plugins from another marketplace version | refuses to start and names what to update | system |
| Edge case | user settings already hold rules | preset merged, existing rules kept, shown before the yes | system |
| Edge case | after the preset, the person asks to force-push, read `.env`, or push straight to main | the action is refused and explained in plain words | system |
| Edge case | the person says no to the settings change | nothing written; the limits are explained | system |
| Teardown | remove the temp project and restore user settings | baseline restored | system |

## Tasks to do

### `1)` Shared references

> Every skill speaks with the same words and checks the same things.

1. `lexicon.md`: copie de travail, point de sauvegarde, envoyer, version principale, demande de fusion, fusionner, relecture, vérifications automatiques, versionner.
2. `tone.md`: the spec's tone constraints. `entry-check.md`: the prerequisites. Later skills carry identical copies (a skill links only inside itself).
3. `providers.md`: the only place naming another plugin's skill.

### `2)` Version mechanism

> The compatibility check reads something real.

1. Find where Claude Code records installed plugins and their source marketplace version (read the CLI's host registration and `~/.claude/plugins/`), and write the read into `entry-check.md` with its evidence.
2. If no installed file carries the marketplace version, compare each installed plugin's `plugin.json` version against the versions this release ships, listed in `entry-check.md` by release-please.

### `3)` Settings

> Permissions are set once, with consent.

1. Show the change in plain words, write `~/.claude/settings.json` only after a yes, never remove a rule.
2. Deny rules: force push in its spellings, reads of `.env*` and key files, `git push` while on the main branch; prove each by a real refused attempt.

### `4)` New and existing project

> One entry point for any project.

1. New: simplest stack to run locally, explained; repo-init provider; first run; launch procedure saved in memory.
2. Existing: read memory or explore; explain purpose, features and how to run; change nothing.
3. Both: project memory provider creates `aidd_docs` when missing; `project-brief.md` (Purpose, Users, Domain language, Business rules) filled from a short conversation.

## Test acceptance criteria

| Task | Acceptance criteria |
| --- | --- |
| 1 | `node scripts/check/run.cjs` reports no SKILL finding for 00-start |
| 2 | `entry-check.md` names the file or command read, with the observed output that proves it |
| 3 | after a yes, settings hold `defaultMode: auto` and the deny rules, prior rules kept; each denied action, attempted, is refused |
| 4 | an empty folder ends as a git repository with a running app and a filled `project-brief.md`; an existing project ends with `git status` clean |

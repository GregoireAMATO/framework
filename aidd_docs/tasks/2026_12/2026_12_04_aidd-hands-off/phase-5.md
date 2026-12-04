---
status: pending
---

# Instruction: Status skill, install prompt and release proof

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── README.md                              ✏️ generated plugin counts and aidd-hands-off section
├── docs/
│   └── CATALOG.md                         ✏️ generated aidd-hands-off section
├── aidd_docs/
│   └── memory/
│       └── project-brief.md               ✏️ key feature row: guided path for non-developers
└── plugins/
    └── aidd-hands-off/
        ├── .claude-plugin/
        │   └── plugin.json                ✏️ skills gains 03-status
        ├── CATALOG.md                     ✅ generated
        ├── README.md                      ✏️ install prompt for non-developers
        └── skills/
            └── 03-status/
                ├── SKILL.md               ✅ router: read state, tell it
                ├── actions/
                │   └── 01-tell.md         ✅ current change, step reached, next action, from feature folder and git
                └── references/
                    ├── entry-check.md     ✅ copy of 00-start's
                    ├── lexicon.md         ✅ copy of 00-start's
                    └── tone.md            ✅ copy of 00-start's
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| --- | --- | --- | --- |
| Setup | a project mid-build, session closed | ready | system |
| Happy path | new session, "où j'en suis ?" | names the change, the step, the next action | system |
| Happy path | paste the install prompt on a workstation with Node and git | stable AIDD plugins and aidd-hands-off installed for the machine; `git status` of the open project unchanged | system |
| Edge case | paste the install prompt without Node or git | stops before installing, shows the IT mail | system |
| Edge case | `claude` not on `PATH` under Claude Desktop | the prompt says how to enable the plugins, or names the gap | system |
| Edge case | `npx @ai-driven-dev/cli@latest setup --global --ide claude --plugins recommended --yes` | aidd-hands-off not installed | cli |
| Teardown | `npx @ai-driven-dev/cli@latest clean --global --force` | baseline restored | cli |

## Tasks to do

### `1)` Status

> Anyone coming back knows where they are.

1. Read the newest feature folder, overview status, plan status and git state; tell them in lexicon words.

### `2)` Install prompt and docs

> A non-developer installs everything with one paste.

1. Prompt in the plugin README: check Node 22.12+ and git, else IT mail; `npx @ai-driven-dev/cli@latest setup --global --ide claude --plugins aidd-context,aidd-dev,aidd-vcs,aidd-pm,aidd-orchestrator,aidd-refine,aidd-hands-off --yes`; `npx @ai-driven-dev/cli@latest doctor --global`; then "lance 00-start".
2. Verify on Claude Desktop alone whether `claude` is on `PATH` for native activation (`cli/README.md:138-142`); write the result and its fallback into the prompt.
3. `project-brief.md` key feature row.

### `3)` Contributor checks

> The pull request passes every gate the repository requires.

1. `pnpm exec lefthook run pre-commit --all-files` (regenerates `CATALOG.md` files and README counts).
2. `make validate`.
3. Test in Claude Code (Code tab of Claude Desktop) and one other tool, per `CONTRIBUTING.md` rule 6.
4. Commits `feat(aidd-hands-off): ...` and `feat(aidd-context): ...` for the exemption, split by path; pull request to `next`.

## Test acceptance criteria

| Task | Acceptance criteria |
| --- | --- |
| 1 | after a session restart, 03-status names the change, step and next action |
| 2 | the install prompt installs the seven plugins with `--global` and writes nothing in the open project; the `PATH` result is recorded with its evidence |
| 3 | `pnpm exec lefthook run pre-commit --all-files` and `make validate` exit 0 |

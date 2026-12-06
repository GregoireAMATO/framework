---
objective: "An installable, off-curated-path aidd-handsoff plugin lets a non-developer in Claude Desktop's Code tab take an idea to a tried and saved change by chaining the stable AIDD skills, without changing any existing plugin."
status: implemented
---

# Plan: aidd-handsoff plugin

Source: aidd_docs/tasks/2026_12/2026_12_04_aidd-handsoff/spec.md

## Phases

| #   | Phase | File | Depends on |
| --- | ----- | ---- | ---------- |
| 1 | Scaffold, register and exempt the plugin | [`phase-1.md`](./phase-1.md) | none |
| 2 | Start skill: new or existing project | [`phase-2.md`](./phase-2.md) | 1 |
| 3 | Think skill and the overview kind | [`phase-3.md`](./phase-3.md) | 2 |
| 4 | Build skill: approved overview to saved change | [`phase-4.md`](./phase-4.md) | 3 |
| 5 | Status skill, install prompt and release proof | [`phase-5.md`](./phase-5.md) | 4 |
| 6 | Profile and learn mode | [`phase-6.md`](./phase-6.md) | 2, 5 |

## External sources

| URL | What it settled |
| --- | --- |
| https://code.claude.com/docs/en/plugins/manifest-reference.md | `plugin.json` holds no permissions field: the preset must go to user settings |
| https://code.claude.com/docs/en/settings.md | `permissions.allow`, `deny` and `defaultMode` in `~/.claude/settings.json`; `auto` takes effect only from user or managed settings; the desktop app reads the same files |
| https://code.claude.com/docs/en/desktop.md | the Code tab reads user settings; Cowork sources plugins from the claude.ai account, out of scope |
| https://code.claude.com/docs/en/skills.md | a plugin skill is always reachable as `/<plugin>:<skill>`, and loads automatically from its `description` |

## Impact

| Category | Verdict and evidence | Handled in |
| --- | --- | --- |
| architecture | a plugin defined by its audience, while `docs/ARCHITECTURE.md` "Who owns what" places by concern; observed: the concerns table must hold one row per plugin (`scripts/check/contracts/custom/architecture-plugins.cjs`). Pending the maintainers' agreement (spec Open Questions) | 1 |
| architecture | cross-plugin addressing: SKILL-22 (`plugins/aidd-context/skills/04-skill-generate/scripts/custom/sibling-plugin.cjs`) flags any `aidd-<x>:<y>` of another plugin in `SKILL.md`, `actions/` and `references/`, exempting only `aidd-orchestrator`; observed. Settled by exempting `aidd-handsoff` the same way | 1 |
| architecture | "Running other skills end to end" is `aidd-orchestrator`'s concern (`docs/ARCHITECTURE.md` Who owns what); 01-think and 02-build sequence skills for one audience: second placement question for the maintainers, unverified | 1 |
| runtime | every flow runs on git: AIDD skills assume it (`aidd-dev/skills/02-implement/actions/01-prepare.md:12-14`, rule IMPLEMENT-05 in `aidd-dev/skills/02-implement/scripts/custom/run-record.cjs`); settled by `aidd-vcs:00-repo-init` on an unversioned folder | 2, 4 |
| runtime | no AIDD skill merges a pull request; observed: `aidd-vcs` ships commit, pull-request, release-tag, resolve-conflict, answer-comments, issue-create | 4 |
| runtime | `aidd-dev:02-implement` reuses the checked-out feature branch, else creates one from the current HEAD (`actions/01-prepare.md:12`); observed | 4 |
| runtime | `aidd-vcs:00-repo-init` is marked experimental (`SKILL.md:9`); accepted | 4 |
| runtime | a locked spec refuses writes (`plugins/aidd-pm/hooks/spec-lock.cjs`) and only the person may lock it (`aidd-pm/skills/04-spec/SKILL.md:24`); `01-plan` and `02-implement` accept a draft spec (observed: no `locked` check in their contracts). Settled: the yes lives in the overview, the spec stays draft | 3, 4 |
| runtime | workstation prerequisites: Node 22.12+, `git`, the `aidd` CLI through `npx`, `claude` on `PATH` for native activation (`cli/README.md:10,19,138-142`), `gh` or `glab` authenticated for merge; `claude` on `PATH` under Claude Desktop alone is unverified | 2, 4, 5 |
| runtime | reading the installed plugins' marketplace version: no mechanism observed yet; settled by a task | 2 |
| runtime | the permission preset and `auto` mode in the Code tab: documented, unverified on a real non-developer workstation | 2, 5 |
| regression | low: one existing file changes, `sibling-plugin.cjs` and its generated copy in `aidd-context/hooks/lib/contracts/`, covered by `scripts/__tests__/check/skill-contract.test.js` (sibling cases at lines 261-276); a developer installing `--plugins recommended` must not receive the plugin, checked by `metadata.recommended: false` | 1, 5 |
| documentation | `docs/ARCHITECTURE.md`, `docs/assets/plugins/plugins.json`, `README.md` and `docs/CATALOG.md` (generated), `aidd_docs/memory/architecture.md` (off-path list, and the provider-naming decision), `aidd_docs/memory/project-brief.md`, the plugin's `README.md`; `docs/ARCHITECTURE.md` Hooks list of plugins following the hook contract; plus the install prompt for non-developers | 1, 3, 5 |

## Rules

| Rule | Why it applies |
| --- | --- |
| `docs/MAINTAINERS.md` "Create a plugin": marketplace entry `strict: true`, `metadata.recommended: false`, release-please config and manifest | the plugin is new and off the curated path |
| `scripts/check/contracts/custom/release-coverage.cjs` (REPO-02) | every marketplace plugin needs a `build-plugin` matrix entry in `.github/workflows/ci.yml` and a release-please package |
| A contract stays in the skill that writes the kind; add one by copying `plugins/aidd-pm/skills/02-user-stories/scripts/`, then `node scripts/check/engine/sync.cjs` | the overview is a new kind written by the think skill |
| A test fails on a rule no fixture makes fire (`docs/ARCHITECTURE.md` Contracts) | each overview rule needs a fixture in `scripts/__tests__/check/` |
| A plugin holds no tests (`aidd_docs/memory/testing.md`) | contract tests go in `scripts/__tests__/` |
| A skill links only inside its own directory; a skill is a router | the plugin's shared lexicon and tone rules are copied per skill or named by intention, never linked across skills |
| Write in Claude Code syntax; skills in English (`CONTRIBUTING.md` rule 3, repo convention) | the person's language is handled by the lexicon, not by the skill text |
| Delegation at most two layers, no cycles; a subagent never calls an orchestrator | build calls `aidd-dev:02-implement`, which may delegate once more |
| Commits split by path, `feat(aidd-handsoff): ...` | release-please versions per path |
| Not added to `.claude/settings.json` `enabledPlugins` | that list holds curated plugins only |

## Decisions

| Decision | Why |
| --- | --- |
| New plugin `aidd-handsoff`, off the curated path, owning "a guided path for non-developers" | no existing skill is touched, and developers installing the recommended set never get skills that trigger on plain-language requests |
| `aidd-handsoff` is exempted from SKILL-22 like `aidd-orchestrator`, and names providers by `/plugin:skill` in its `references/providers.md` | calls by name are deterministic for a non-developer path; runtime discovery by description was the alternative |
| The person-facing summary is a new kind, `overview.md`, in the feature folder beside `spec.md` and `plan.md`, regenerated from them and judged by its own contract | spec and plan stay AIDD's and authoritative; a script, not a model, keeps the overview free of code and file names |
| Git is always present: an unversioned folder gets `aidd-vcs:00-repo-init` locally | a no-git mode would need a fake sha for IMPLEMENT-05 and prose workarounds in four plugins |
| The build skill sequences skills itself instead of calling `aidd-orchestrator:01-sdlc` | 01-sdlc always re-plans from the contract and opens a pull request through its own path |
| Merge is an action of the build skill, stopping on any repository rule that blocks it | no AIDD skill merges; the spec stops on protection instead of bypassing it |
| The person's yes is recorded in the overview's front matter (`status: approved`, date); the spec stays draft | locking needs a hand edit by the person and would block the loop back to 01-think |
| Merge supports GitHub and GitLab through `gh` or `glab` | the hosts the target teams use; the lexicon's "demande de fusion" covers both |
| Business memory is the project memory's `project-brief.md`, filled through `aidd-context:02-project-memory` | one memory bank; a developer taking over the POC finds it where AIDD keeps it |
| Compatibility = installed AIDD plugins come from the same marketplace version as `aidd-handsoff` | the plugin ships in the same release, so one version settles it |
| First release tagged `aidd-handsoff-v0.1.0`, status beta in `docs/assets/plugins/plugins.json` | unproven with real non-developers |
| The person's profile (mode `do` or `learn`, concepts seen) lives in the AIDD user folder (`~/.config/aidd`, the CLI's), apart from the project memory; the preset allows writing it | it follows the person across projects, and a project never carries one person's preferences; Claude Code guards every write under `~/.claude`, even an allowed one, so each concept noted there would stop on an approval |

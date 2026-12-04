---
status: pending
---

# Instruction: Build skill, approved overview to saved change

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
└── plugins/
    └── aidd-hands-off/
        ├── .claude-plugin/
        │   └── plugin.json                       ✏️ skills gains 02-build
        └── skills/
            └── 02-build/
                ├── SKILL.md                      ✅ router: prepare, build, check, try, review, save, merge
                ├── actions/
                │   ├── 01-prepare.md             ✅ refuse unless the overview is approved; repo-init if unversioned; fresh branch from up-to-date main, uncommitted work set aside
                │   ├── 02-build.md               ✅ implement provider on the plan
                │   ├── 03-check.md               ✅ assert and test providers, in plain words
                │   ├── 04-try.md                 ✅ prepare the environment, demo data, run locally, IT mail for admin rights
                │   ├── 05-review.md              ✅ review provider with the work named explicitly
                │   ├── 06-save.md                ✅ commit provider; on GitHub or GitLab, push and draft pull request
                │   └── 07-merge.md               ✅ merge with gh or glab when checks pass; on a protection rule, name the approver, draft the request, stop
                └── references/
                    ├── entry-check.md            ✅ copy of 00-start's
                    ├── lexicon.md                ✅ copy of 00-start's
                    ├── tone.md                   ✅ copy of 00-start's
                    ├── handover.md               ✅ when the AI judges it is going in circles: propose a developer, draft the message
                    └── providers.md              ✅ aidd-vcs:00-repo-init, aidd-dev:02-implement, aidd-dev:03-assert, aidd-dev:06-test, aidd-dev:05-review, aidd-vcs:01-commit, aidd-vcs:02-pull-request
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| --- | --- | --- | --- |
| Setup | a project with an approved overview | ready | system |
| Happy path | "vas-y, construis" on a local-only project | built, checked, tried with demo data, reviewed, saved; `run.md` passes IMPLEMENT-05 with a real sha | system |
| Happy path | same on a GitHub repo and on a GitLab repo, unprotected | draft pull or merge request opened, then merged | system |
| Edge case | overview still draft | refuses; `git status` and branches unchanged | system |
| Edge case | another change in progress on the current branch | new branch from up-to-date main; the previous branch intact | system |
| Edge case | unversioned folder | local git created, said in plain words | system |
| Edge case | `gh` or `glab` missing or logged out | stops before pushing, guides the login or drafts the IT mail | system |
| Edge case | main requires an approval | stops before merge; request open; approver and a ready message shown | system |
| Edge case | trying changes the idea | back to 01-think; built work kept on its branch | system |
| Teardown | delete temp repos, branches and remote requests | baseline restored | system |

## Tasks to do

### `1)` Prepare

> Every change starts clean from the main version.

1. Entry check and status summary; refuse unless `overview.md` reads approved.
2. Repo-init provider when no `.git`; fetch, switch to up-to-date main, branch per memory `vcs.md`, set uncommitted work aside or ask.

### `2)` Build, check, try, review

> Build, check, try, review: no review spent on a changed idea.

1. Implement, assert and test providers; report in lexicon words.
2. Try: install what the project needs, IT mail for admin rights, demo data with the person, run, launch procedure saved in memory.
3. Review provider with the plan and branch named.

### `3)` Save and merge

> The person goes as far as merging, never around a rule.

1. Commit provider; on a hosted repo push and draft request through the pull-request provider.
2. Merge with `gh` or `glab` when checks pass; on a protection rule explain who approves, draft the request, stop.
3. Handover reference applies at any step.

## Test acceptance criteria

| Task | Acceptance criteria |
| --- | --- |
| 1 | started from a feature branch, the new branch's merge base is the up-to-date main; with a draft overview nothing changes |
| 2 | `run.md` passes `validate-implement.cjs`; the review file names the work and passes REVIEW-01 |
| 2 | no message to the person during 02-build holds a file name, code or a technical term outside the lexicon |
| 3 | on a protected main the request stays open and unmerged, with the approval message shown, on GitHub and on GitLab |

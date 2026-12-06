# Run: aidd-handsoff plugin

## Run 1

- Head: `07269d5`
- Left: live checks ran headless with `claude -p --plugin-dir`, not in Claude Desktop's Code tab; the install prompt, `claude` on `PATH` under Desktop, the settings merge on a real workstation, GitHub and GitLab merges and protection stops, and a second tool per CONTRIBUTING rule 6 are untested; `cli-type-honesty` fails without these changes too (shallow clone, no `origin/next`); a bare `git push` from the main branch is not expressible as a deny rule; 02-build was changed after the first live run (memory files follow the branch, local merge) and verified by a second cycle

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | `claude plugin marketplace add` then `plugin install aidd-handsoff@aidd-framework` in an isolated config | installed, version 0.1.0 |
| 1.2 | `node scripts/check/run.cjs`; ci.yml matrix line removed then restored | clean; REPO-02 fires without the line |
| 1.3 | sibling test written first, then exemption; `node --test scripts/__tests__/check/skill-contract.test.js` | failed before, 64 pass after |
| 1.4 | `node scripts/check/run.cjs` architecture-plugins check | clean |
| 2.1 | `validate-skill.cjs plugins/aidd-handsoff/skills/00-start` | exit 0 |
| 2.2 | `claude plugin list --json` and `installed_plugins.json` after install | versions and a shared `gitCommitSha` per plugin, read by entry-check |
| 2.3 | `claude -p` with the preset: `cat .env`, force push, push to main, push and force push of a feature branch | denied, denied, denied, allowed, denied |
| 2.4 | headless 00-start in an empty folder | app created, three commits, `project-brief.md` filled, settings left untouched as asked |
| 3.1 | `overview-contract.test.js`, each rule broken in turn | 5 pass; each broken rule turns it red |
| 3.2 | headless 01-think on the test project; spec, plan and overview validators | all exit 0; spec draft |
| 3.3 | overview front matter after the yes | `status: approved`, `approved: 2026-12-04` |
| 4.1 | second headless cycle: `git stash list` and memory block of `CLAUDE.md` | no new stash; seven memory imports kept |
| 4.2 | headless 02-build: assert, review and run files in the feature folder | built, checked, reviewed, committed |
| 4.3 | local project: `git log --graph main` after the yes to merge | main holds prices and categories by merge commits |
| 5.1 | headless 03-status | change, step and next action told; nothing written |
| 5.2 | install prompt written in the plugin README | not run on a workstation |
| 5.3 | `pnpm exec lefthook run pre-commit --all-files` | every job passes but `cli-type-honesty`, which fails on the base too; scripts tests 2866 pass, 0 fail |

## Run 2

- Head: `895a4c0`
- Left: live checks ran headless with `claude -p` and the marketplace installed from this checkout, not in Claude Desktop's Code tab; tasks 1 to 5 were not rerun live and their Run 1 results stand, except 2.4, whose flow now holds the profile step and was rerun up to the business memory; "passe" and switching mode by saying so are untested live; the preset's allow rule was given on the command line, as the settings step was declined; `cli-type-honesty` passes once `origin/next` is fetched, Run 1's failure came from the shallow clone

| Task | Validation | Result |
| ---- | ---------- | ------ |
| 1.1 | `claude plugin marketplace add` of this checkout, then `claude plugin install` of the seven plugins | installed, read from the checkout |
| 1.2 | `node scripts/check/run.cjs` | exit 0 |
| 1.3 | `node --test scripts/__tests__/check/skill-contract.test.js scripts/__tests__/check/overview-contract.test.js` | 69 pass, 0 fail |
| 1.4 | `node scripts/check/run.cjs` architecture-plugins check | clean |
| 2.1 | `validate-skill.cjs` on `00-start` after `03-profile.md` and the renumbering | exit 0, after splitting one step into a sub-item (SKILL-11) |
| 2.2 | entry check of a headless `00-start` | plugins found, same release; not rerun otherwise |
| 2.3 | not rerun: deny rules unchanged, one allow rule added | Run 1 result stands |
| 2.4 | headless 00-start in an empty folder, settings declined, learn mode chosen | app created and running, three commits then a fourth for the business rules, `project-brief.md` filled, settings untouched |
| 3.1 | overview contract test | 5 pass, within the 69 of 1.3 |
| 3.2 | `validate-spec.cjs` and `validate-plan.cjs` on this task folder | exit 0 each |
| 3.3 | not rerun: 01-think unchanged but its tone references | Run 1 result stands |
| 4.1 | not rerun: 02-build unchanged but its tone references | Run 1 result stands |
| 4.2 | not rerun | Run 1 result stands |
| 4.3 | not rerun | Run 1 result stands |
| 5.1 | headless 03-status, new session, learn mode, profile hashed before and after | change, step, next action and "1 notion sur 13 : git"; profile unchanged; the first run named the concept "put under git", fixed by the developer's word column |
| 5.2 | install prompt | not run on a workstation |
| 5.3 | `pnpm exec lefthook run pre-commit --all-files` | every job passes, `cli-type-honesty` included; scripts tests 2869 pass, 0 fail |
| 6.1 | headless 00-start: the mode question, the yes, the profile written | profile under `~/.config/aidd/handsoff/` with `learn`; under `~/.claude/` every write was refused even with an allow rule, so the location moved; with a `~/.config/aidd/handsoff/**` allow rule, no approval asked |
| 6.2 | same session: the project put under git, then the business rules saved | "Versionner (git)" explained once, the commit of the same message left for later; next message explains "Point de sauvegarde (commit)"; the profile lists `put under git` then `commit` |
| 6.3 | `handsoff-shared-references.test.js` before the copies, after them, and with one `profile.md` edited alone | fails on the missing copy; 3 pass; fails on the drifting copy |

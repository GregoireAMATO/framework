# Run: aidd-handsoff plugin

## Run 1

- Head: `0568032`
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

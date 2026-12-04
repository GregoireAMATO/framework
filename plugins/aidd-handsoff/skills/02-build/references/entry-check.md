# Entry check

What the guided path needs before it starts, and how each item is read.

| Need | Read with | Fails when |
| --- | --- | --- |
| Node 22.12 or later | `node --version` | missing, or older |
| git | `git --version` | missing |
| The stable AIDD plugins | `claude plugin list --json`, else `installed_plugins.json` under `$CLAUDE_CONFIG_DIR` or `~/.claude/plugins/` | one of `aidd-context`, `aidd-dev`, `aidd-vcs`, `aidd-pm`, `aidd-orchestrator`, `aidd-refine` is missing or disabled |
| One release of the marketplace | the `gitCommitSha` of each `aidd-*@aidd-framework` entry in `installed_plugins.json` | an AIDD plugin's sha differs from `aidd-handsoff`'s |
| The host's tool, for a hosted project only | `gh auth status` for GitHub, `glab auth status` for GitLab, the host read from the `origin` remote | missing or logged out |

## When a check fails

| Case | Do |
| --- | --- |
| Node or git missing | stop before any change, fill `it-request-template.md` and show the mail |
| A plugin missing, or from another release | stop, name the plugins to update in plain words, and give the update step |
| The host's tool missing | stop before sending anything, offer to guide the login, or fill the mail when installing needs admin rights |
| No `gitCommitSha` recorded | fall back to the major versions: `aidd-context` 2, `aidd-dev` 2, `aidd-vcs` 2, `aidd-pm` 2, `aidd-orchestrator` 2, `aidd-refine` 3 |

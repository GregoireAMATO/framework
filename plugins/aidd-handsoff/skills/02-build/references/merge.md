# Merge

How a merge request is merged, per host, and what stops it.

| Host | Merge | Read who must approve |
| --- | --- | --- |
| GitHub | `gh pr merge <number> --merge` | `gh pr view <number> --json reviewDecision,reviewRequests`, the branch's rulesets and `CODEOWNERS` |
| GitLab | `glab mr merge <number>` | `glab mr view <number>` approvals, and the project's approval rules |

| Case | Do |
| --- | --- |
| Checks still running | wait, and tell the person in plain words |
| A check fails | explain the failure in plain words, fix it, save, and send again |
| An approval or a protection rule blocks the merge | name who must approve, draft the request message, leave the merge request open, and stop |
| The host refuses for any other reason | quote its one decisive line in plain words, and stop |

- Never bypass a rule: no admin merge, no force, no change of the branch's protection.

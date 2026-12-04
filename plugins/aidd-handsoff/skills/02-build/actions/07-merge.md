# 07 - Merge

Merge the change into the main version when every rule allows it.

## Input

The draft merge request.

## Process

1. Ask the person for their yes to merge, recalling that the change will then be in the main version.
2. Mark the merge request ready, and wait for its automatic checks as [merge](../references/merge.md) says.
3. Read who must approve, per host, as the merge reference says.
   - An approval or a rule is missing: name who must approve, draft the request message, leave the merge request open, and stop.
4. Merge it as the merge reference says, and check the main version holds the change.
5. Switch back to the main version, update it, and tell the person their change is in.

## Output

The change merged into the main version, or the merge request open with the approval request ready.

# 04 - Translate

Write the overview the person reads and approves.

## Input

The feature folder holding the spec and the plan.

## Process

1. Fill `overview.md` in the feature folder from the [overview template](../assets/overview-template.md), rewriting it whole from the spec and the plan.
   - What you get: the result the person will have, from the spec's target.
   - Steps: each phase, described by what becomes visible.
   - What may change elsewhere: the plan's impacts, in plain words.
   - Your decisions: the questions still theirs.
   - A phase touching sign-in, payment or personal data: add a step line saying a developer could review it.
2. Set its status to draft and its approval to none.
3. Run this skill's `scripts/validate-overview.cjs` on it, fix each finding and run it again, and after 3 passes stop and show what is left.
4. Read [approve](05-approve.md).

## Output

A draft `overview.md` that passes its contract.

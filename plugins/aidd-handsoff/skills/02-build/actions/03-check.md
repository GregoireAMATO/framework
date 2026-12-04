# 03 - Check

Make sure what was built does what the plan promised.

## Input

The built change.

## Process

1. Run the check provider of [providers](../references/providers.md) on the feature folder.
2. Run the test provider on the code the change touched.
3. Tell the person the result of the automatic checks in one line.
   - A check fails: tell them it is being fixed, and read [build](02-build.md) with the failure.
4. Read [try](04-try.md).

## Output

Every automatic check passing, the person told so.

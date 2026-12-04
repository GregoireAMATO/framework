# 01 - Prepare

Start the change from a clean copy of the main version.

## Input

The project, and the feature folder of the change.

## Process

1. Run each check of the [entry check](../references/entry-check.md), and stop on a failure as it says.
2. Read the newest feature folder's `overview.md`, and stop unless its status is approved.
   - Not approved: tell the person the change must be approved first, and offer to finish thinking it through.
3. Put the folder under git with the repository provider of [providers](../references/providers.md) when it has no `.git`, and tell the person their work is now saved step by step.
4. Run `git status`, and set aside each uncommitted change with `git stash push -u`, telling the person it is kept aside.
5. Switch to the main version, and update it from `origin` when there is one.
6. Create the change's branch from it, named per the project memory's version-control conventions, else `feat/` and the feature folder's slug.
7. Read [build](02-build.md).

## Output

A new branch from the up-to-date main version, the earlier work kept on its own branch or aside.

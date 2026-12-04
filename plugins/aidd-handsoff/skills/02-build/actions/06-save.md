# 06 - Save

Save the change, and send it when the project is hosted.

## Input

The reviewed change.

## Process

1. Run the save provider of [providers](../references/providers.md) for what is not saved yet.
2. Read the `origin` remote, and on a local project merge the change into the main version locally.
   - Ask the person for their yes, recalling that the change will then be in the main version.
   - Yes: switch to the main version, run `git merge --no-ff` on the change's branch, check the main version holds the change, tell the person it is in, and stop here.
   - No: tell them the change stays saved apart on its working copy, and stop here.
3. Push the change's branch to `origin`.
4. Run the merge request provider to open a draft merge request from the change's branch to the main version.
5. Read [merge](07-merge.md).

## Output

The change saved, merged locally on a local project, or sent with a draft merge request on a hosted one.

## Rules

- Never push the main version, and never force a push.

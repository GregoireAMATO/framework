# 06 - Save

Save the change, and send it when the project is hosted.

## Input

The reviewed change.

## Process

1. Run the save provider of [providers](../references/providers.md) for what is not saved yet.
2. Read the `origin` remote, and stop here on a local project, telling the person the change is saved on their computer.
3. Push the change's branch to `origin`.
4. Run the merge request provider to open a draft merge request from the change's branch to the main version.
5. Read [merge](07-merge.md).

## Output

The change saved, and on a hosted project sent with a draft merge request.

## Rules

- Never push the main version, and never force a push.

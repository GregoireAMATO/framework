# 01 - Tell

Say where the person's work stands.

## Input

The project folder.

## Process

1. Run each check of the [entry check](../references/entry-check.md), and tell the person in plain words what is missing, if anything.
2. Read the newest feature folder under `aidd_docs/tasks/`.
   - None: tell the person no change is in progress, and that they can describe an idea.
3. Read its state, from the first case that holds.
   - No `overview.md`, or a draft one: the idea is being thought through.
   - An approved overview and a plan not implemented: the change is being built, at the plan's first phase not done.
   - An implemented plan and an open merge request: the change waits for its merge, or for the approval it names.
   - An implemented plan, merged or on a local project: the change is done.
4. Read the current branch and `git status`, and note any work not saved.
5. Tell the person, in three lines, the change by its overview title, the step reached, and the next action with the sentence that starts it.
6. In learn mode, add one line: how many concepts of the lexicon they have seen, out of how many, each named by its developer's word from `lexicon.md`, and the one the next action will bring, if any.

## Output

The person knows the change in progress, its step and the next action.

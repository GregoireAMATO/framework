---
name: 03-status
description: Tells someone who does not code which change is in progress, the step it reached and the next action, when they ask where they are.
argument-hint: project folder
---
# Status

```mermaid
flowchart LR
  entry([where am I]) --> tell["actions/01-tell.md"] --> done((told))
```

Each box is a file: read it, then do what it says.

## Transversal rules

- Write every message to the person as `references/tone.md` says, with the words of `references/lexicon.md` and the mode of `references/profile.md`.
- Change nothing: this skill only reads.

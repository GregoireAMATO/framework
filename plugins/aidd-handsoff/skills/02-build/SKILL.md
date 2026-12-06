---
name: 02-build
description: Builds a change someone who does not code approved, then checks, tries, reviews, saves and merges it, when they ask to build it.
argument-hint: approved overview
---
# Build

```mermaid
flowchart LR
  entry([approved overview]) --> prepare["actions/01-prepare.md"]
  prepare -->|"not approved, or a need is missing"| stop((stop))
  prepare --> build["actions/02-build.md"] --> check["actions/03-check.md"]
  check -->|"a check fails"| build
  check --> try["actions/04-try.md"]
  try -->|"a fix"| build
  try -->|"the idea changes"| think((back to 01-think))
  try --> review["actions/05-review.md"]
  review -->|"a finding to fix"| build
  review --> save["actions/06-save.md"]
  save -->|"local project"| done((merged locally))
  save --> merge["actions/07-merge.md"]
  merge -->|"a rule blocks"| waiting((waiting for approval))
  merge --> merged((merged))
```

Each box is a file: read it, then do what it says.

## Transversal rules

- Write every message to the person as `references/tone.md` says, with the words of `references/lexicon.md` and the mode of `references/profile.md`.
- Offer a developer's help as `references/handover.md` says, at any step.
- Call another plugin's skill only as `references/providers.md` lists it.
- Never work on the main version directly, and never bypass a rule of the repository.

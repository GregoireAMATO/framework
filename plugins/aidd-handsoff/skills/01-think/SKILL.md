---
name: 01-think
description: Turns the idea of someone who does not code into a plain-language overview they approve, over an AIDD spec and plan, when they describe a change.
argument-hint: idea
---
# Think

```mermaid
flowchart LR
  entry([idea]) --> explore["actions/01-explore.md"]
  explore -->|"a need is missing"| stop((stop))
  explore --> frame["actions/02-frame.md"] --> plan["actions/03-plan.md"]
  plan --> translate["actions/04-translate.md"] --> approve["actions/05-approve.md"]
  approve -->|"the idea changes"| explore
  approve -->|"a detail to fix"| translate
  approve -->|"yes"| done((approved overview))
```

Each box is a file: read it, then do what it says.

## Transversal rules

- Write every message to the person as `references/tone.md` says, with the words of `references/lexicon.md` and the mode of `references/profile.md`.
- Show the person only the overview, never the spec or the plan.
- Never lock the spec: it stays draft so the idea can change.
- Call another plugin's skill only as `references/providers.md` lists it.

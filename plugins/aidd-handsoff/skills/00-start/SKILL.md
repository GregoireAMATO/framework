---
name: 00-start
description: Opens a project for someone who does not code, creating a new application or explaining an existing one, when they want to start.
argument-hint: idea | project folder
---
# Start

```mermaid
flowchart LR
  entry([idea or project]) --> check["actions/01-check.md"]
  check -->|"a need is missing"| stop((stop))
  check -->|"ready"| settings["actions/02-settings.md"]
  settings --> profile["actions/03-profile.md"]
  profile -->|"empty folder"| create["actions/04-new-project.md"]
  profile -->|"existing project"| explain["actions/05-existing-project.md"]
  create --> memory["actions/06-business-memory.md"]
  explain --> memory
  memory --> done((done))
```

## Transversal rules

- Write every message to the person as `references/tone.md` says, with the words of `references/lexicon.md` and the mode of `references/profile.md`.
- Change nothing in the project, the settings or the profile before the person's yes to that change.
- Call another plugin's skill only as `references/providers.md` lists it.

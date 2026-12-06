# Profile

What the guided path remembers about the person, across projects: how they want to be spoken to, never what gets built.

## Where

`handsoff/profile.md` in the AIDD user folder: `$AIDD_USER_CONFIG_DIR`, else `$XDG_CONFIG_HOME/aidd`, else `~/.config/aidd`. It belongs to the person, never to a project: nothing of it is written in a project or committed.

Not under the Claude folder: Claude Code guards every write there, so each concept noted would stop on an approval.

## Shape

```markdown
# Profile

## Mode

do

## Concepts seen

- branch
- commit
```

- Mode is `do` or `learn`. A missing file or an unknown mode reads as `do`.
- Concepts seen lists the technical terms of `lexicon.md` already explained to the person, one per line, in the lexicon's first column.

## Modes

| Mode | The person wants | So |
| --- | --- | --- |
| do | the result | the lexicon's words only, nothing explained |
| learn | the result, and to understand how it is made | each concept is explained once, the first time it really happens, then named by its developer's word |

## Changing it

- The person asks to understand ("explain it to me", "I want to understand"): set the mode to `learn`, and say so in one line.
- The person asks to stop explaining ("skip", "stop explaining"): for "skip", skip the explanation of this step only; for a lasting stop, set the mode to `do`, and say so in one line.
- Write only the mode and the concepts seen; never remove a concept already seen.

## What it never changes

The profile decides how Claude speaks and explains. It never changes what is built, the person's yes before every change of the project, or a rule of the settings preset. On how the project is built, the project memory wins.

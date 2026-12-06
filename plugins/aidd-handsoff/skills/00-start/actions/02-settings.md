# 02 - Settings

Set the permissions the guided path relies on, once per workstation.

## Input

The user settings file: `settings.json` under `$CLAUDE_CONFIG_DIR`, else under `~/.claude/`.

## Process

1. Read the user settings file and compare it with the [settings preset](../assets/settings-preset.json).
   - Every preset value already there: go to step 6.
2. Tell the person in plain words what the preset changes: Claude asks less often and only for risky actions, it may note how they want to be accompanied, and three things stay forbidden whatever is asked.
3. Ask for their yes.
   - No: write nothing, tell them Claude will ask before many actions, and go to step 6.
4. Merge the preset into the user settings file, keeping every existing key and rule, and adding each allow and deny rule once.
5. Read the file back and check it parses and holds every preset value, fixing and repeating until it does.
6. Read [profile](03-profile.md).

## Output

The user settings hold the preset, or the person declined it.

## Rules

- Never remove or weaken a rule the person already has.

# 03 - Profile

Ask how the person wants to be accompanied, once per workstation.

## Input

The person's profile, as [profile](../references/profile.md) places and shapes it.

## Process

1. Read the profile.
   - It exists: tell the person in one line which mode is set and how to change it, then go to step 5.
2. Ask one question: do they only want the result, or do they also want to understand, along the way, what is being done.
3. Tell them their answer will be noted on this computer for all their projects, that they can change it at any time by saying so, and ask for their yes.
   - No: write nothing, use `do` for this conversation, and go to step 5.
4. Write the profile with the chosen mode and no concept seen, then read it back and check its shape.
   - `learn`: the yes also covers noting each concept once it is explained.
5. Read [new project](04-new-project.md) when the folder holds no file other than hidden ones, else [existing project](05-existing-project.md).

## Output

The profile holds the person's mode, or the person declined and the conversation uses `do`.

## Rules

- Never write the profile inside a project.

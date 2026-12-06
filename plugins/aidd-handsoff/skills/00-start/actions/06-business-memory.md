# 06 - Business Memory

Keep the project's business knowledge where any later session finds it.

## Input

The project, and what the person said about it.

## Process

1. Create the project memory with the memory provider of [providers](../references/providers.md) when `aidd_docs/memory/` is missing.
2. Read `project-brief.md`, and list what its purpose, users, domain words and business rules leave empty or unclear.
3. Ask the person about each gap, one question at a time, in their words.
4. Write each answer into its section of `project-brief.md` through the memory provider.
5. Tell the person what Claude will now remember about their project, in plain words.
6. Tell them they can describe their first idea now, and that nothing will change without their yes.

## Output

`project-brief.md` holds the purpose, users, domain words and business rules the person gave.

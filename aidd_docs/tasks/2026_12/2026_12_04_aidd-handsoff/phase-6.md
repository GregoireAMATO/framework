---
status: done
---

# Instruction: Profile and learn mode

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── aidd_docs/
│   └── tasks/2026_12/2026_12_04_aidd-handsoff/
│       └── spec.md                        ✏️ profile, modes, done-when
├── scripts/
│   └── __tests__/check/
│       └── handsoff-shared-references.test.js  ✅ the four copies of tone, lexicon and profile stay one text
└── plugins/
    └── aidd-handsoff/
        ├── README.md                      ✏️ two modes
        └── skills/
            ├── 00-start/
            │   ├── SKILL.md               ✏️ profile step in the flow
            │   ├── actions/
            │   │   ├── 02-settings.md     ✏️ goes on to the profile; merges allow rules too
            │   │   ├── 03-profile.md      ✅ ask the mode once per workstation
            │   │   ├── 04-new-project.md  ✏️ renumbered from 03
            │   │   ├── 05-existing-project.md  ✏️ renumbered from 04
            │   │   └── 06-business-memory.md   ✏️ renumbered from 05
            │   ├── assets/
            │   │   └── settings-preset.json  ✏️ allows writing the profile
            │   └── references/
            │       ├── lexicon.md         ✏️ explanation column for learn mode
            │       ├── profile.md         ✅ where, shape, modes, what it never changes
            │       └── tone.md            ✏️ learn mode rules
            ├── 01-think/, 02-build/       ✏️ SKILL.md names the profile; references copied from 00-start
            └── 03-status/                 ✏️ same, and actions/01-tell.md tells the concepts seen
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| --- | --- | --- | --- |
| Happy path | first 00-start, the person wants to understand | profile written with `learn`, in the AIDD user folder | system |
| Happy path | learn mode, 02-build creates the working copy | "copie de travail (branche)" and its two-line explanation, once; the term is added to the concepts seen | system |
| Happy path | learn mode, a later session meets the same concept | the technical term alone, no explanation | system |
| Edge case | the profile under the Claude folder | every write stops on an approval, even with an allow rule: rejected location | system |
| Edge case | no profile | messages as before: lexicon words only | system |
| Edge case | "passe" during an explanation | the step goes on without the explanation | system |
| Edge case | one copy of tone, lexicon or profile edited alone | the shared-references test fails | script |

## Tasks to do

### `1)` Profile

> The path remembers how the person wants to be accompanied, outside any project.

1. `references/profile.md`: location under the Claude folder, shape, modes, how it changes, what it never changes.
2. `00-start/actions/03-profile.md`: ask once, with the person's yes, renumber the next actions.

### `2)` Learn mode

> A curious person understands what is done, one concept at a time.

1. `tone.md` learn mode rules; `lexicon.md` explanation column; every `SKILL.md` names the profile.
2. `03-status` adds the concepts seen in learn mode.

### `3)` Copies and checks

> The four copies never drift.

1. `scripts/__tests__/check/handsoff-shared-references.test.js`, failing before the copies exist and when one drifts.
2. `validate-skill.cjs` on the four skills, `node scripts/check/run.cjs`, `pnpm exec lefthook run pre-commit --all-files`.

## Test acceptance criteria

| Task | Acceptance criteria |
| --- | --- |
| 1 | the profile is read from and written to the AIDD user folder only, with no approval prompt under the preset; without it, mode is `do` |
| 2 | in learn mode, each concept is explained once, then named by its technical term; 03-status writes nothing |
| 3 | the shared-references test is red on a missing or drifting copy, green otherwise; every check exits 0 |

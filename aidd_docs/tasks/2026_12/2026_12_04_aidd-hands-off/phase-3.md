---
status: pending
---

# Instruction: Think skill and the overview kind

## Architecture projection

> Tree of the final files from the project root, each folder ending in `/`. ✅ create · ✏️ modify · ❌ delete

```txt
.
├── docs/
│   └── ARCHITECTURE.md                            ✏️ Hooks: aidd-hands-off follows the hook contract
├── scripts/
│   └── __tests__/
│       └── check/
│           └── overview-contract.test.js          ✅ one fixture per rule, modeled on brainstorm-contract.test.js
└── plugins/
    └── aidd-hands-off/
        ├── .claude-plugin/
        │   └── plugin.json                        ✏️ skills gains 01-think
        ├── hooks/
        │   └── hooks.json                         ✅ SessionStart, PostToolUse, Stop on artifacts.cjs, modeled on aidd-refine
        └── skills/
            └── 01-think/
                ├── SKILL.md                       ✅ router: explore, frame, plan, translate, approve
                ├── actions/
                │   ├── 01-explore.md              ✅ brainstorm the idea, one question at a time
                │   ├── 02-frame.md                ✅ spec provider, spec kept draft
                │   ├── 03-plan.md                 ✅ plan provider
                │   ├── 04-translate.md            ✅ regenerate overview.md from spec and plan, validate it
                │   └── 05-approve.md              ✅ the yes sets the overview to approved, with its date
                ├── assets/
                │   └── overview-template.md       ✅ status draft or approved; What you get, Steps, What may change elsewhere, Your decisions
                ├── references/
                │   ├── entry-check.md             ✅ copy of 00-start's
                │   ├── lexicon.md                 ✅ copy of 00-start's
                │   ├── tone.md                    ✅ copy of 00-start's
                │   └── providers.md               ✅ aidd-refine:01-brainstorm, aidd-pm:04-spec, aidd-dev:01-plan
                └── scripts/
                    ├── contract.json              ✅ kind overview, scope aidd_docs/tasks/**/overview.md
                    └── validate-overview.cjs      ✅ copied from 02-user-stories, pointed at overview
```

## Test Scope

| Scenario | Action | Observable outcome | Actor |
| --- | --- | --- | --- |
| Setup | a project after 00-start | ready | system |
| Happy path | "j'ai une idée : prévenir quand le stock passe sous 10", no command typed | one feature folder with `spec.md`, `plan.md`, `overview.md`, each passing its contract | system |
| Happy path | the person says yes | `overview.md` front matter reads approved with the date; `spec.md` stays draft | system |
| Edge case | the idea changes after an approval | spec and plan updated, overview regenerated back to draft | system |
| Edge case | an overview with a code fence, a file path or an unfilled slot | `validate-overview.cjs` fails with the matching rule; the Stop hook asks once to fix it | cli |
| Edge case | a plan touching auth, payment or personal data | the overview says a developer could review it, without blocking | system |
| Teardown | delete the feature folder | baseline restored | system |

## Tasks to do

### `1)` Overview kind

> A script, not a model, decides whether an overview fits a non-developer.

1. Write the contract test first, one failing fixture per rule.
2. Template with `status` (draft, approved) and `approved` date; contract copied from `plugins/aidd-pm/skills/02-user-stories/scripts/`: OVERVIEW-01 template, OVERVIEW-02 no code, OVERVIEW-03 no file path, OVERVIEW-04 `approved` date present when approved.
3. `hooks/hooks.json` modeled on aidd-refine; `node scripts/check/engine/sync.cjs` generates `artifacts.cjs`, `lib/host.cjs`, `lib/contracts/`; `docs/ARCHITECTURE.md` Hooks names the plugin.

### `2)` The loop

> Brainstorm, spec and plan run as one conversation.

1. Entry check and status summary first.
2. Call the providers in order, artifacts untouched, spec never locked.
3. Answer the plan's "Approve, correct, or explore more?" only from the person's answer to the overview.

### `3)` Translation and approval

> The person reads only the overview.

1. Fill the template: what you get, steps as what becomes visible, what may change elsewhere, decisions as questions; validate, at most 3 passes.
2. Every validation request recalls that nothing changes without a yes; the yes sets `status: approved` and the date.

## Test acceptance criteria

| Task | Acceptance criteria |
| --- | --- |
| 1 | `overview-contract.test.js` passes and fires every rule; `node scripts/check/run.cjs` reports nothing to repair |
| 2 | the folder's `spec.md` and `plan.md` pass `validate-spec.cjs` and `validate-plan.cjs`; `spec.md` status is draft |
| 3 | an approved `overview.md` passes `validate-overview.cjs`; no message to the person holds a file name, code or a technical term outside the lexicon |

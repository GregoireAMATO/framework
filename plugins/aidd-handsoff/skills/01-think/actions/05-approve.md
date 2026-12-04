# 05 - Approve

Get the person's yes on the overview.

## Input

The draft overview.

## Process

1. Show the overview to the person in the conversation, and recall that nothing will be built without their yes.
2. Ask for their yes, a detail to fix, or a change of idea.
3. On an explicit yes, set the overview's status to approved and its approval to today's date.
   - Answer the plan's approval question with approve.
   - Run `scripts/validate-overview.cjs` on the overview, fix each finding and run it again until it passes.
   - Tell the person the change is ready to be built whenever they ask, and stop here.
4. Update the spec or the plan and read [translate](04-translate.md) for a detail to fix, else read [explore](01-explore.md) with the new idea.

## Output

An approved `overview.md`, dated, beside an approved plan.

## Rules

- Take only an explicit yes as approval, never silence or a question.

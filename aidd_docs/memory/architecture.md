# Architecture

CLI internals: [`internal/cli/architecture.md`](internal/cli/architecture.md). Plugin taxonomy: [`docs/ARCHITECTURE.md`](../../docs/ARCHITECTURE.md).

## Stack

| Part | What |
| --- | --- |
| Product | markdown skills, agents, rules and templates; an LLM interprets them, no runtime |
| Delivery | Node and pnpm; `cli/` is the `aidd` binary, `kanban/` a private package |
| Manifest | `.claude-plugin/marketplace.json`; plugin versions are release-please's (`deployment.md`) |

## How it fits together

```mermaid
flowchart LR
    Manifest[".claude-plugin/marketplace.json"] -->|lists| Plugins["plugins/"]
    Plugins -->|ship| Surfaces["skills · agents · commands · hooks · rules"]
    CLI["cli/ · aidd"] -->|reads| Manifest
    CLI -->|installs into| Target["a project's AI tool directory"]
    Tool["AI coding tool"] -->|invokes| Surfaces
```

- `cli/` and `kanban/` each have their own lockfile and install alone.
- `pnpm-workspace.yaml` lists no `packages:` on purpose: membership would change how their dependencies resolve.
- CI type-checks, lints and tests both; only `cli/` is published.

## Key decisions

| Decision | Why |
| --- | --- |
| Knowledge and execution separated | a knowledge plugin produces artifacts to read; it never writes or runs application source |
| Concern decides placement | a missing capability goes to the plugin owning the concern; the caller delegates |
| A skill is a router | `SKILL.md` dispatches to actions; the only place a capability is named |
| Recipe skills discover providers at runtime | by description; only agent permission lists and the references of the sequencing plugins (`aidd-orchestrator`, `aidd-handsoff`) name a provider |
| Observation is its own layer | `aidd-telemetry` counts what a session consumed; it never touches application source |
| A launcher runs an external binary, never embeds it | `kanban` broke that and was unwired |

## Gotchas

- Off the curated install path: `aidd-ui` (beta), `aidd-telemetry` (beta, opt-in), `aidd-qa` (unproven outside this repository), `aidd-handsoff` (beta, for non-developers).
- A skill never links outside itself: the tree ships flat and as a marketplace, and no relative path survives both.
- So each `aidd-handsoff` skill carries its own copy of the shared references and the IT mail template; `scripts/__tests__/check/handsoff-shared-references.test.js` keeps the copies one text.
- Per-person state goes in the AIDD user folder, never under `~/.claude`: Claude Code asks on every write there, allow rule or not.
- Bundled hooks run Node: without `node` on `PATH`, no memory refresh and no task question.

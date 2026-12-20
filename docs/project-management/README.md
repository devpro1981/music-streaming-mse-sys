# Project management

The backlog follows SAFe, reduced to what helps one developer. Every item is a Markdown file with fields at the top. [BOARD.md](BOARD.md) is generated from them.

| Level | Answers | Rule |
|---|---|---|
| Epic | What outcome, and how will we know? | Has a hypothesis, a minimum viable product and exit criteria |
| Feature | What capability? | Belongs to an epic. Ordered by WSJF |
| Story | What can be finished in a session or two? | Belongs to a feature. At most 8 points |
| Defect | What is wrong, or will be? | Outlives the session that found it |

Enabler epics and features build the technical base. Capabilities, Agile Release Trains and the other large-solution parts of SAFe are left out, because there is one team.

## Planning

- A program increment (PI) matches a stage of the [roadmap](roadmap.md). It ends when its exit criteria are met, not on a date.
- Only the current stage is split into stories. Features for later stages are outlines, because what we learn will change them.
- WSJF is (value + urgency + enablement) ÷ size, using 1, 2, 3, 5, 8, 13 and 20. Dependencies can overrule it.

## Status

`backlog` → `ready` → `in-progress` → `review` → `done`

- **Ready:** acceptance criteria can be checked, and everything it depends on is done or comes just before it.
- **Done:** every criterion is ticked after being checked, the build and workspace checks pass, and the docs and handovers are current.

## Defects

Fix a small problem within the current story. Record a defect when the problem is found outside the story, or cannot be fixed now, including a known limit that will matter later.

| Severity | Meaning |
|---|---|
| Critical | Data loss, a security hole, or nobody can play music |
| High | A main function fails, or other work is blocked |
| Medium | Has a workaround, or will matter at a later stage |
| Low | Minor, or accepted for now |

`target` names the stage by which it should be resolved.

## Commands

```bash
node tools/backlog.mjs new story "Title" --parent FT-003 --project ingest
node tools/backlog.mjs board
node tools/backlog.mjs check
```

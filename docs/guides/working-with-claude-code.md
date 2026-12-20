# Working with Claude Code

## A session

| Step | Say | What happens |
|---|---|---|
| Start | `/session-start` or "start ST-006" | Claude reads the handovers and the story, then proposes a plan |
| Build | Discuss and review | One story per session where possible |
| End | `/session-end` | Claude updates the story, the board and the handovers, then proposes a commit |

Claude commits and pushes only when you ask.

## Handovers

- [wsp-handover.md](../../wsp-handover.md) covers the whole workspace and is loaded in every session.
- Each project has its own, such as [ingest-handover.md](../../services/ingest-service/ingest-handover.md), read only when that project is touched.
- Sessions are numbered across the workspace. `S0007` is the same session in every file, and the entries link to each other.
- Each file keeps its own last 5 sessions. A project that is rarely touched keeps its sessions for longer than the workspace file does.

Creating a session with `node tools/handover.mjs new` moves the oldest of six sessions into, for example, `handover-archive/S0001.md` beside the handover, updates the archive index and corrects every link to it. Nothing is deleted.

The top of each handover describes the present and is rewritten. The session entries below are history and are left alone.

## Where knowledge goes

| Knowledge | Place |
|---|---|
| What to do next, and what just happened | Handover |
| A decision and its reasons | ADR |
| A problem that outlives the session | Defect |
| An instruction Claude must always follow | `CLAUDE.md`, or `.claude/rules` for one file type |
| How the system works | `docs`, or the project's own `docs` |

Keep `CLAUDE.md` files short. Claude loads them in full.

## Personal settings

`CLAUDE.local.md` and `.claude/settings.local.json` are ignored by Git. Use them for preferences that apply only to you or to one machine.

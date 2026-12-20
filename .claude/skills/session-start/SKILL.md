---
name: session-start
description: Start a coding session in this repository. Use at the beginning of a session, or when the developer says "start", "continue" or "what's next".
---

# Start a session

1. Read `wsp-handover.md`: current state, next up and blockers.
2. Run `git status` and `git log --oneline -5`. If uncommitted work does not match the handover, tell the developer before changing anything.
3. Choose the item: the one the developer named, otherwise the first under "Next up". Read its file under `docs/project-management/`, its parent feature and the items it depends on.
4. Read `CLAUDE.md` and `<project>-handover.md` of each project the item touches.
5. Tell the developer in a few lines: the item, the plan, how each acceptance criterion will be checked, and any open question. Wait for agreement if the plan needs a decision.
6. Set the item's `status` to `in-progress` and run `node tools/backlog.mjs board`.

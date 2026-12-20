---
name: session-end
description: Finish a coding session in this repository by updating the backlog and handovers. Use when the developer says "wrap up", "end session" or "handover", or when context is running low.
---

# End a session

1. Run the checks that fit the change. Note what passed, what failed and what was not run.
2. Update the item: tick only criteria that were checked, and set `status` (`done` only when all are ticked). Record longer-term problems as defects with the `backlog` skill.
3. Create the entries. This also archives sessions beyond the last 5:

   ```bash
   node tools/handover.mjs new "Short title" --projects ingest,infra --items ST-006
   ```

   Leave out `--projects` for workspace-only work. Project names: `ingest`, `catalog`, `playback`, `gateway`, `web`, `infra`.
4. Replace every `_TODO_` in the new entries. Keep each line to one or two sentences. The workspace entry says what changed overall. Project entries hold the detail.
5. Rewrite "Current state", "Next up" and "Blockers" at the top of each changed handover. They describe now, not history. Remove what is no longer true.
6. Run `node tools/backlog.mjs board`, then `node tools/check.mjs`, and fix what they report.
7. Show the developer a summary and a proposed commit message. Do not commit unless asked.

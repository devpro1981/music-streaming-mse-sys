---
name: backlog
description: Add or change epics, features, stories and defects in this repository. Use when planning, splitting a feature, or recording a problem for later.
---

# Work with the backlog

The rules are in `docs/project-management/README.md`.

```bash
node tools/backlog.mjs new feature "Title" --parent EP-003
node tools/backlog.mjs new story "Title" --parent FT-009 --project infra
node tools/backlog.mjs new defect "Title" --project ingest
```

1. Look for an existing item on `BOARD.md` first.
2. Create the item, then replace every placeholder. Acceptance criteria must be things that can be checked by running something.
3. Split a story above 8 points.
4. Run `node tools/backlog.mjs board`, then `node tools/check.mjs`.

Fix a small problem inside the current story. Record a defect when it will outlive the session.

# ADR-0009: Backlog and handovers in the repository

**Status:** accepted · **Date:** 2026-12-20

## Context

Work happens in Claude Code sessions that start without memory of the last one. An outside tracker would not be visible to them by default.

## Decision

Keep the backlog as SAFe epics, features and stories in Markdown, with longer-term problems as defects. Keep a handover for the workspace and one for each project, with the last 5 sessions in each and older ones archived. Scripts in `tools/` create, move and check them, and CI runs the checks.

## Consequences

- History, reviews and search work for planning as they do for code
- Status changes are commits
- There is no drag-and-drop board. `BOARD.md` is generated
- If more people join, GitHub Issues may fit better

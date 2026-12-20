---
id: EP-001
type: epic
kind: enabler
title: Engineering foundation
status: in-progress
pi: PI-1
---

# EP-001: Engineering foundation

## Epic hypothesis

For a one-person team working with Claude Code, who need to pick up work cleanly between sessions, this monorepo keeps code, docs, backlog and handovers together, so that any session can start from the repository alone.

## Leading indicators

- A fresh clone builds and starts with the documented commands on macOS and Windows
- A new Claude Code session finds its next task without extra explanation

## Minimum viable product

- The monorepo, local infrastructure, CI and tracing

## Exit criteria

- [ ] CI is green on `main`
- [ ] One request can be traced across two services

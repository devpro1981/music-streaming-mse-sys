---
id: FT-001
type: feature
kind: enabler
title: Monorepo and working agreement
status: in-progress
parent: EP-001
pi: PI-1
value: 8
urgency: 13
enablement: 13
size: 3
---

# FT-001: Monorepo and working agreement

## Benefit hypothesis

One repository with shared rules lets every session start from the same facts.

## Acceptance criteria

- [ ] One command checks handovers, backlog and links
- [ ] CI runs that command and the JVM build on every pull request
- [ ] Kotlin style and static analysis fail the build

## Out of scope

Deployment, which is [FT-010](../features/FT-010-continuous-delivery.md).

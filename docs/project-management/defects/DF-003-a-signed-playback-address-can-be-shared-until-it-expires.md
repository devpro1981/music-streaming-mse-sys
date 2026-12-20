---
id: DF-003
type: defect
title: A signed playback address can be shared until it expires
status: backlog
severity: low
project: playback
target: PI-3
---

# DF-003: A signed playback address can be shared until it expires

**Found in:** architecture review

## Problem

The edge checks only the signature and expiry. Anyone who receives the address can stream that track until it expires.

## Impact

Acceptable for Creative Commons and personal files. Not acceptable for licensed music.

## Workaround

Keep expiry short, and upload only music that may be shared.

## Closed when

- [ ] The risk is accepted in an ADR, or grants are tied to a session or protected by DRM before licensed music is added

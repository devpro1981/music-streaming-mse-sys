---
id: FT-006
type: feature
kind: business
title: Secure playback
status: backlog
parent: EP-002
pi: PI-1
value: 13
urgency: 8
enablement: 8
size: 8
---

# FT-006: Secure playback

## Benefit hypothesis

Short-lived signed addresses let a cache serve audio without asking a service for every segment.

## Acceptance criteria

- [ ] Audio is served by the edge, never by a JVM service
- [ ] An expired or altered address is refused
- [ ] Each play of 30 seconds or more is recorded

## Out of scope

DRM and offline playback.

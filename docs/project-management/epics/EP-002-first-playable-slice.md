---
id: EP-002
type: epic
kind: business
title: First playable slice
status: backlog
pi: PI-1
---

# EP-002: First playable slice

## Epic hypothesis

For a listener who wants to hear music in a browser, this slice lets them sign in, find a track and play it, so that every later stage extends a working system.

## Leading indicators

- Time from pressing play to first audio
- Share of uploads that become playable without manual work

## Minimum viable product

- One admin can upload, one listener can sign in, search and play, and the play is recorded

## Exit criteria

- [ ] The end-to-end test passes in CI
- [ ] Audio bytes never pass through a JVM service
- [ ] A load baseline is recorded

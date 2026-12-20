---
id: FT-003
type: feature
kind: business
title: Audio ingest
status: backlog
parent: EP-002
pi: PI-1
value: 13
urgency: 13
enablement: 13
size: 8
---

# FT-003: Audio ingest

## Benefit hypothesis

Turning one upload into streamable segments proves the riskiest part of the system first.

## Acceptance criteria

- [ ] An uploaded file becomes an HLS rendition set without manual steps
- [ ] A bad file fails with a reason and never blocks other jobs
- [ ] `TrackReady` is published at least once for every completed track

## Out of scope

Bulk import, artist self-service and loudness normalisation.

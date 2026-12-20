---
id: ST-011
type: story
title: List a track when it is ready
status: backlog
parent: FT-004
project: catalog
points: 5
pi: PI-1
depends-on: ST-009
---

# ST-011: List a track when it is ready

As a listener, I want new tracks to appear by themselves, so that I can find them as soon as they are playable.

## Acceptance criteria

- [ ] `catalog-service` is in the Gradle build and CI
- [ ] It consumes `TrackReady` and stores the track in its own database
- [ ] Receiving the same event twice changes nothing
- [ ] An unreadable event goes to a dead-letter topic and does not stop the others

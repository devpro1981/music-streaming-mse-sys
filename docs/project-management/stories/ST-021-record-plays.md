---
id: ST-021
type: story
title: Record plays
status: backlog
parent: FT-006
project: playback
points: 5
pi: PI-1
depends-on: ST-019
---

# ST-021: Record plays

As a product owner, I want plays counted once they last 30 seconds, so that I know what people listen to.

## Acceptance criteria

- [ ] The web app reports progress, and Playback publishes play events to Kafka
- [ ] Events for one listening session stay in order
- [ ] A play is counted once, also when reports are repeated
- [ ] A report for someone else’s grant is refused

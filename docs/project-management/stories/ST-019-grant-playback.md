---
id: ST-019
type: story
title: Grant playback
status: backlog
parent: FT-006
project: playback
points: 5
pi: PI-1
depends-on: ST-011, ST-018
---

# ST-019: Grant playback

As a listener, I want permission to stream a track when I press play, so that only signed-in listeners can stream.

## Acceptance criteria

- [ ] `playback-service` is in the Gradle build and CI
- [ ] `POST /api/playback/grants` returns a signed playlist address and its expiry
- [ ] The address stays valid for the track length plus a margin
- [ ] Playback learns about tracks from `TrackReady` and does not call Catalog
- [ ] The signing secret comes from configuration and can be rotated without breaking active plays

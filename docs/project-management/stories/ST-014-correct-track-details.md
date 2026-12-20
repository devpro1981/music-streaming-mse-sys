---
id: ST-014
type: story
title: Correct track details
status: backlog
parent: FT-004
project: catalog
points: 3
pi: PI-1
depends-on: ST-012
---

# ST-014: Correct track details

As an administrator, I want to correct a title, artist or album, so that mistakes at upload are not permanent.

## Acceptance criteria

- [ ] Catalog is the owner of these details after a track is ready
- [ ] A repeated `TrackReady` does not undo a correction
- [ ] Two edits at the same time do not silently overwrite each other

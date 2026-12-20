---
id: ST-007
type: story
title: Reject files that are not playable audio
status: backlog
parent: FT-003
project: ingest
points: 3
pi: PI-1
depends-on: ST-006
---

# ST-007: Reject files that are not playable audio

As an administrator, I want a clear reason when a file cannot be used, so that I can fix it without reading logs.

## Acceptance criteria

- [ ] ffprobe decides the type. The file name and declared content type are not trusted
- [ ] A file without an audio stream ends as `REJECTED` with a readable reason
- [ ] Duration, sample rate and channels are stored for accepted files
- [ ] ffprobe runs with a time limit and no network access

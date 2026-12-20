---
id: ST-008
type: story
title: Transcode to HLS at two bitrates
status: backlog
parent: FT-003
project: ingest
points: 8
pi: PI-1
depends-on: ST-007
---

# ST-008: Transcode to HLS at two bitrates

As a listener, I want audio prepared at more than one quality, so that playback adapts to my connection.

## Acceptance criteria

- [ ] Each track gets AAC renditions at 96 and 160 kbps in fragmented MP4 segments of about 6 seconds
- [ ] Segments of both renditions line up, so switching has no audible gap
- [ ] Files are written under `segments/{trackId}/{revision}/` and are never overwritten
- [ ] A crashed or restarted service resumes or repeats unfinished jobs
- [ ] The number of parallel ffmpeg processes is configurable
- [ ] Output plays in hls.js and in Safari

## Notes

ffmpeg must be installed locally until the service has a container image.

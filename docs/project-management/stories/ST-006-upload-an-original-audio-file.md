---
id: ST-006
type: story
title: Upload an original audio file
status: backlog
parent: FT-003
project: ingest
points: 5
pi: PI-1
depends-on: ST-004
---

# ST-006: Upload an original audio file

As an administrator, I want to upload an audio file with its title, artist and album, so that it can be prepared for streaming.

## Acceptance criteria

- [ ] `POST /api/ingest/tracks` streams the file to the `originals` bucket without holding it in memory
- [ ] The response is `202 Accepted` with a track id and a status address
- [ ] The job is stored in the `ingest` database as `UPLOADED`
- [ ] Files over the configured limit are refused with `413`
- [ ] If storage fails, no job is left behind that claims success

## Notes

Storage is reached through an interface with an S3 implementation. See [ADR-0007](../../adr/0007-object-storage-behind-an-interface.md).

---
id: ST-010
type: story
title: See and retry failed jobs
status: backlog
parent: FT-003
project: ingest
points: 3
pi: PI-1
depends-on: ST-008
---

# ST-010: See and retry failed jobs

As an administrator, I want to see the status of an upload and retry a failed one, so that temporary faults do not need a new upload.

## Acceptance criteria

- [ ] `GET /api/ingest/tracks/{id}` returns the status and any failure reason
- [ ] A failed job can be retried, and a rejected file cannot
- [ ] Automatic retries stop after a configured number of attempts

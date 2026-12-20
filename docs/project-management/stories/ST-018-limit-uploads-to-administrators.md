---
id: ST-018
type: story
title: Limit uploads to administrators
status: backlog
parent: FT-005
project: gateway
points: 5
pi: PI-1
depends-on: ST-017
---

# ST-018: Limit uploads to administrators

As an administrator, I want only administrators able to upload, so that listeners cannot add content.

## Acceptance criteria

- [ ] The gateway passes a token to services, and each service validates it
- [ ] A listener gets `403` from Ingest, and an anonymous request gets `401`
- [ ] Calling a service directly without a token fails
- [ ] Ingest may then listen on more than `127.0.0.1`

---
id: ST-005
type: story
title: Trace a request locally
status: backlog
parent: FT-002
project: infra
points: 5
pi: PI-1
depends-on: ST-011
---

# ST-005: Trace a request locally

As a developer, I want one trace that covers HTTP and Kafka, so that I can see where time is spent across services.

## Acceptance criteria

- [ ] An OpenTelemetry collector and a trace viewer are in the local Compose file
- [ ] An upload produces one trace that spans Ingest and Catalog
- [ ] Logs carry the trace id

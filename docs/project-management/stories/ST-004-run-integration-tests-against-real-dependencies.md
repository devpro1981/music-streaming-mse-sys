---
id: ST-004
type: story
title: Run integration tests against real dependencies
status: backlog
parent: FT-002
project: ingest
points: 3
pi: PI-1
depends-on: ST-001
---

# ST-004: Run integration tests against real dependencies

As a developer, I want tests that start PostgreSQL, Kafka and object storage themselves, so that they behave the same locally and in CI.

## Acceptance criteria

- [ ] One test writes and reads through each dependency
- [ ] The image versions match `infra/local/compose.yaml`
- [ ] Tests do not depend on containers that are already running

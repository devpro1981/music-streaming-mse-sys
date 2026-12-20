---
id: ST-004
type: story
title: Run integration tests against real dependencies
status: done
parent: FT-002
project: ingest
points: 3
pi: PI-1
depends-on: ST-001
---

# ST-004: Run integration tests against real dependencies

As a developer, I want tests that start PostgreSQL, Kafka and object storage themselves, so that they behave the same locally and in CI.

## Acceptance criteria

- [x] One test writes and reads through each dependency
- [x] The image versions match `infra/local/compose.yaml`
- [x] Tests do not depend on containers that are already running

## Notes

Checked on 2026-12-20 on macOS with Colima:

- `PostgresIT`, `KafkaIT` and `ObjectStorageIT` each write and read back. The report shows 8 integration tests, none skipped.
- The containers take their images from `compose.yaml`. With the PostgreSQL tag changed to `18.6`, Gradle ran the tests again and started `postgres:18.6`. The tag was then put back.
- `./gradlew build` passed with the Compose stack stopped, and the integration tests passed with it running. No test container was left behind.

On [pull request #2](https://github.com/devpro1981/music-streaming-mse-sys/pull/2), both CI jobs passed and the `jvm` job ran `integrationTest`.

# Ingest service handover

**Workspace:** [wsp-handover.md](../../wsp-handover.md) · **Older sessions:** [archive](handover-archive/README.md)

## Current state

A Spring Boot skeleton with a health endpoint and one unit test. An `integrationTest` suite starts real PostgreSQL, Kafka and SeaweedFS with Testcontainers, using the images in `infra/local/compose.yaml`. `./gradlew build` runs it. It passes on macOS with Colima and has not yet run in CI.

## Next up

1. Push and get CI passing to close [ST-004](../../docs/project-management/stories/ST-004-run-integration-tests-against-real-dependencies.md).
2. [ST-006](../../docs/project-management/stories/ST-006-upload-an-original-audio-file.md): first real endpoint. Move the clients it uses from the `integrationTest` suite to `implementation`, and reuse `Containers` in its tests.

## Blockers

None.

## Sessions

Newest first, last 5 only.

<a id="s0003"></a>
### S0003 · 2026-12-20 · Integration tests with real dependencies

- **Workspace session:** [S0003](../../wsp-handover.md#s0003)
- **Work items:** ST-002, ST-004, ST-029
- **Done:** Added an `integrationTest` suite in `src/integrationTest`. It covers PostgreSQL, Kafka and object storage, plus a test that every image in `compose.yaml` is pinned. `LocalInfrastructure` reads images and settings from `compose.yaml`, and `Containers` holds one shared container per dependency.
- **Decisions and surprises:** The clients (JDBC driver, `kafka-clients`, AWS SDK v2 2.61.4) are test-scoped until ST-006 needs them. Kafka 4 rejects a `delivery.timeout.ms` below `linger.ms` + `request.timeout.ms`. On a 2 GiB Colima VM the Compose Kafka was OOM-killed during the tests, so the test broker's heap is now capped at 256 MB.
- **Verified:** 8 integration tests pass, none skipped, with the Compose stack both stopped and running. A temporary tag change to `postgres:18.6` re-ran the tests and started that exact image. No test containers were left behind.
- **Next:** Wait for CI on push, then ST-006.

<a id="s0002"></a>
### S0002 · 2026-12-20 · Foundation verified on macOS

- **Workspace session:** [S0002](../../wsp-handover.md#s0002)
- **Work items:** ST-001, ST-028, DF-001
- **Done:** First build and start of the skeleton. No code changed.
- **Decisions and surprises:** The Gradle download timed out while Kaspersky was active. The setup guide has the way round it.
- **Verified:** `./gradlew build` passes, and the health endpoint reports `UP` on macOS.
- **Next:** ST-004.

<a id="s0001"></a>
### S0001 · 2026-12-20 · Workspace foundation

- **Workspace session:** [S0001](../../wsp-handover.md#s0001)
- **Work items:** ST-001, DF-001
- **Done:** Added the Spring Boot application, a health endpoint, a test and the [design](docs/design.md).
- **Decisions and surprises:** It listens on `127.0.0.1` until ST-018 adds authentication. The job table will act as the work queue, so long transcodes do not hold Kafka messages open.
- **Verified:** Nothing. Not compiled.
- **Next:** ST-001, then ST-004.

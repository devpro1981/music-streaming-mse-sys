# Ingest service handover

**Workspace:** [wsp-handover.md](../../wsp-handover.md) · **Older sessions:** [archive](handover-archive/README.md)

## Current state

A Spring Boot skeleton with a health endpoint and one test. It builds, its test passes and it starts on macOS.

## Next up

1. [ST-004](../../docs/project-management/stories/ST-004-run-integration-tests-against-real-dependencies.md): integration tests with real dependencies.
2. [ST-006](../../docs/project-management/stories/ST-006-upload-an-original-audio-file.md): first real endpoint.

## Blockers

None.

## Sessions

Newest first, last 5 only.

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

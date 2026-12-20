# Workspace handover

**Board:** [BOARD.md](docs/project-management/BOARD.md) · **Roadmap:** [roadmap.md](docs/project-management/roadmap.md) · **Older sessions:** [archive](handover-archive/README.md)

| Project | Handover | State |
|---|---|---|
| Ingest | [ingest-handover.md](services/ingest-service/ingest-handover.md) | Skeleton, builds and starts |
| Catalog | [catalog-handover.md](services/catalog-service/catalog-handover.md) | Planned |
| Playback | [playback-handover.md](services/playback-service/playback-handover.md) | Planned |
| Gateway | [gateway-handover.md](services/gateway/gateway-handover.md) | Planned |
| Web | [web-handover.md](apps/web/web-handover.md) | Planned |
| Infrastructure | [infra-handover.md](infra/infra-handover.md) | Local stack works on macOS |

## Current state

PI-1, step 1 of 7. ST-001 and ST-002 are closed. ST-004 is in review on `feature/implement-p2`: the work is committed but not pushed, and CI has not run.

## Next up

1. Push `feature/implement-p2`, check that both CI jobs pass with the integration tests, then move [ST-004](docs/project-management/stories/ST-004-run-integration-tests-against-real-dependencies.md) to `done` and merge.
2. [ST-006](docs/project-management/stories/ST-006-upload-an-original-audio-file.md): the first real Ingest endpoint.
3. [ST-029](docs/project-management/stories/ST-029-protect-main-and-scan-for-secrets.md): protect `main` and turn on secret scanning, when the developer chooses.

## Blockers

None.

## Sessions

Newest first, last 5 only.

<a id="s0003"></a>
### S0003 · 2026-12-20 · Integration tests with real dependencies

- **Work items:** ST-002, ST-004, ST-029
- **Projects:** [ingest](services/ingest-service/ingest-handover.md#s0003)
- **Outcome:** ST-002 is closed, and branch protection and secret scanning moved to ST-029. ST-004 is in review: ingest has an `integrationTest` suite that starts PostgreSQL, Kafka and SeaweedFS from the images pinned in `compose.yaml`.
- **Verified:** `./gradlew build` passed on macOS with Colima, both with the Compose stack stopped and with it running. `node tools/check.mjs` and the tool tests pass. CI has not run on this branch yet.
- **Next:** Push `feature/implement-p2` and get CI passing to close ST-004, then ST-006.

<a id="s0002"></a>
### S0002 · 2026-12-20 · Foundation verified on macOS

- **Work items:** ST-001, ST-028, DF-001
- **Projects:** [ingest](services/ingest-service/ingest-handover.md#s0002), [infra](infra/infra-handover.md#s0002)
- **Outcome:** The foundation works on macOS without code changes. Windows moved to ST-028. IntelliJ ignore rules and setup notes added.
- **Verified:** The developer ran the build, the containers, the database logins, the buckets, Kafka and the health endpoint on macOS. The workspace checks and tool tests pass in the checkout.
- **Next:** ST-002.

<a id="s0001"></a>
### S0001 · 2026-12-20 · Workspace foundation

- **Work items:** ST-001, DF-001
- **Projects:** [ingest](services/ingest-service/ingest-handover.md#s0001), [infra](infra/infra-handover.md#s0001)
- **Outcome:** Created the monorepo, documentation, nine ADRs, the PI-1 backlog, local infrastructure, an Ingest skeleton and the workspace tools.
- **Verified:** The tool tests, the workspace checks, the ignore rules and `docker compose config` pass. The Gradle build and the containers were not run, because neither Maven Central nor a Docker engine was available.
- **Next:** ST-001 on a development machine. Expect small fixes.

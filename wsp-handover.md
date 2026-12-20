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

PI-1, step 1 of 7. The layout, documentation, backlog and tools are in place. The build and the local stack work on macOS. ST-001 and DF-001 are closed.

## Next up

1. [ST-002](docs/project-management/stories/ST-002-publish-to-github-with-passing-ci.md): push `feature/init-implement`, get CI passing and merge it into `main`.
2. [ST-004](docs/project-management/stories/ST-004-run-integration-tests-against-real-dependencies.md), then [ST-006](docs/project-management/stories/ST-006-upload-an-original-audio-file.md): begin Ingest.

## Blockers

None.

## Sessions

Newest first, last 5 only.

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

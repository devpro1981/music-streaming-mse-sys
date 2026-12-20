# Music streaming workspace

Microservices monorepo: Kotlin and Spring Boot services, a React web app, Kafka, PostgreSQL and object storage. It is built one story at a time.

@wsp-handover.md

## Session routine

1. Start: use the `session-start` skill. Work on one story or defect.
2. Before changing a project, read its `CLAUDE.md` and its `<project>-handover.md`.
3. End: use the `session-end` skill, also when the story is unfinished.

Open archived sessions only when a current handover points to one. Never load a whole archive folder.

## Commands

| Task | Command |
|---|---|
| Build and test the services | `./gradlew build` |
| Run integration tests (needs Docker) | `./gradlew :services:ingest-service:integrationTest` |
| Run one service | `./gradlew :services:ingest-service:bootRun` |
| Start local infrastructure | `docker compose -f infra/local/compose.yaml up -d --wait` |
| Check handovers, backlog and links | `node tools/check.mjs` |
| Test the tools | `node --test "tools/*.test.mjs"` |
| Update the board | `node tools/backlog.mjs board` |

## Rules

- **Scope:** change only what the current story needs. Put other problems in the backlog as a defect.
- **Boundaries:** a service never reads another service's database, imports its code or shares domain classes. Integrate through HTTP or Kafka. See `docs/architecture/service-boundaries.md`.
- **Audio:** audio bytes never pass through a service on the way to a listener.
- **Events:** change `docs/architecture/events.md` in the same commit as an event. A breaking change needs a new topic version.
- **Decisions:** a new technology, boundary or contract style needs an ADR in `docs/adr/`. Ask the developer before choosing.
- **Versions:** JVM versions live only in `gradle/libs.versions.toml`, image versions only in `infra/local/compose.yaml`. Check the current release before adding one.
- **Secrets:** never commit real credentials. Local defaults are marked `local-only`.
- **Music:** never commit licensed audio. Generate test tones with ffmpeg.

## Finished means

Every acceptance criterion was checked by running something, not by reading code. `./gradlew build` and `node tools/check.mjs` pass. Report anything that could not be run as unverified.

## Git

Work on a branch such as `feature/st-006-upload-original`, never directly on `main`. Start commit messages with the item id: `ST-006: stream uploads to object storage`. Commit and push only when the developer asks.

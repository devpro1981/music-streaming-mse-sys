# music-streaming-mse-sys

A music streaming system built in stages, from one laptop towards a million concurrent listeners. Development is done with Claude Code and one human developer.

**Where things stand:** [wsp-handover.md](wsp-handover.md) · **What is next:** [board](docs/project-management/BOARD.md)

## Start

You need JDK 17 or newer to run Gradle (it downloads JDK 25 for compiling if needed), Node 22 or newer, and Docker. See [development setup](docs/guides/development-setup.md).

```bash
docker compose -f infra/local/compose.yaml up -d --wait
./gradlew build
./gradlew :services:ingest-service:bootRun
node tools/check.mjs
```

On Windows, use `.\gradlew.bat` in PowerShell.

## Layout

| Path | Contents | Handover | State |
|---|---|---|---|
| [services/ingest-service](services/ingest-service/README.md) | Upload, checking and transcoding | [ingest](services/ingest-service/ingest-handover.md) | Skeleton |
| [services/catalog-service](services/catalog-service/README.md) | Track details and search | [catalog](services/catalog-service/catalog-handover.md) | Planned |
| [services/playback-service](services/playback-service/README.md) | Play permission and play events | [playback](services/playback-service/playback-handover.md) | Planned |
| [services/gateway](services/gateway/README.md) | Entry point and login | [gateway](services/gateway/gateway-handover.md) | Planned |
| [apps/web](apps/web/README.md) | Browser app | [web](apps/web/web-handover.md) | Planned |
| [infra](infra/README.md) | Local infrastructure, later cloud | [infra](infra/infra-handover.md) | Compose file |
| [docs](docs/README.md) | Architecture, decisions, guides, backlog | [workspace](wsp-handover.md) | |
| `tools` | Handover, backlog and link checks | [workspace](wsp-handover.md) | |

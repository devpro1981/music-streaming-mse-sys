---
id: ST-001
type: story
title: Verify the foundation on a development machine
status: done
parent: FT-001
project: workspace
points: 3
pi: PI-1
---

# ST-001: Verify the foundation on a development machine

As a developer, I want a fresh clone to build and start, so that later stories begin from a working base.

## Acceptance criteria

- [x] `./gradlew build` passes on macOS
- [x] `docker compose -f infra/local/compose.yaml up -d --wait` reports every container healthy
- [x] Each service login can open its own database and is refused by the others
- [x] `node tools/check.mjs` and `node --test "tools/*.test.mjs"` pass
- [x] The versions that worked are recorded in [the development setup guide](../../guides/development-setup.md)

## Notes

Closes [DF-001](../defects/DF-001-jvm-build-and-local-containers-have-never-been-run.md). Windows moved to [ST-028](ST-028-verify-the-foundation-on-windows.md).

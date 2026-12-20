---
id: DF-001
type: defect
title: JVM build and local containers have never been run
status: done
severity: high
project: workspace
target: PI-1
---

# DF-001: JVM build and local containers have never been run

**Found in:** foundation session S0001

## Problem

The Gradle build, the Ingest skeleton and the Compose stack were written where Maven Central and a Docker engine were not available. The Compose file passes `docker compose config`, and versions were read from the projects’ own sources, but nothing has been compiled or started.

## Impact

The first build may fail on a dependency or configuration detail, and other stories would inherit the fault.

## Workaround

None needed. The build and the containers ran on macOS without changes.

## Closed when

- [x] [ST-001](../stories/ST-001-verify-the-foundation-on-a-development-machine.md) is done

# Infrastructure handover

**Workspace:** [wsp-handover.md](../wsp-handover.md) · **Older sessions:** [archive](handover-archive/README.md)

## Current state

The Compose file defines PostgreSQL, Kafka and SeaweedFS. All three start healthy on macOS.

## Next up

1. [ST-016](../docs/project-management/stories/ST-016-run-keycloak-with-its-realm-in-code.md): add Keycloak, once the gateway work begins.

## Blockers

None.

## Sessions

Newest first, last 5 only.

<a id="s0002"></a>
### S0002 · 2026-12-20 · Foundation verified on macOS

- **Workspace session:** [S0002](../wsp-handover.md#s0002)
- **Work items:** ST-001, ST-028, DF-001
- **Done:** First start of the local stack. Nothing needed changing.
- **Decisions and surprises:** None.
- **Verified:** Containers healthy, each login limited to its own database, both buckets present, anonymous bucket requests refused with `403`, and a Kafka topic created and deleted.
- **Next:** ST-016, once the gateway work begins.

<a id="s0001"></a>
### S0001 · 2026-12-20 · Workspace foundation

- **Workspace session:** [S0001](../wsp-handover.md#s0001)
- **Work items:** ST-001, DF-001
- **Done:** Added PostgreSQL, Kafka and SeaweedFS with health checks, and one database and login per service.
- **Decisions and surprises:** PostgreSQL 18 images expect the volume at `/var/lib/postgresql`, not its `data` folder. Kafka does not create topics automatically.
- **Verified:** `docker compose config` only. No container was started.
- **Next:** ST-001.

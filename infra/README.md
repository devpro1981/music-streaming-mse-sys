# Infrastructure

Local infrastructure for development. Kubernetes and cloud configuration arrive in PI-2.

```bash
docker compose -f infra/local/compose.yaml up -d --wait   # start
docker compose -f infra/local/compose.yaml down           # stop, keep data
docker compose -f infra/local/compose.yaml down -v        # stop and delete all local data
```

| Service | Address | Login |
|---|---|---|
| PostgreSQL 18 | `localhost:5432`, databases `ingest`, `catalog`, `playback` | The database name, password `local-only` |
| Kafka | `localhost:9092` | None |
| Object storage (SeaweedFS, S3 API) | `http://localhost:8333`, buckets `originals`, `segments` | `local-access`, `local-only` |

Everything listens on `127.0.0.1` only. To change a port or password, copy `local/.env.example` to `local/.env`.

The databases are created only when the PostgreSQL volume is new. After changing `local/postgres/01-databases.sql`, delete the volumes with `down -v`.

**Handover:** [infra-handover.md](infra-handover.md) · **Docs:** [docs](docs/README.md) · **Workspace:** [README](../README.md)

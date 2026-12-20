# Ingest service

Takes an uploaded audio file, checks it, turns it into HLS segments and announces that the track is ready. So far it is a Spring Boot skeleton with a health endpoint.

```bash
./gradlew :services:ingest-service:bootRun
./gradlew :services:ingest-service:test
```

It listens on `http://127.0.0.1:8081`, on this machine only, because it has no authentication until ST-018.

**Handover:** [ingest-handover.md](ingest-handover.md) · **Docs:** [docs](docs/README.md) · **Workspace:** [README](../../README.md)

# Service boundaries

| Project | Owns | Publishes | Consumes | Must not |
|---|---|---|---|---|
| Ingest | Uploads, jobs, the files in object storage | `TrackReady` | | Serve audio, or own track details after a track is ready |
| Catalog | Title, artist, album, search | | `TrackReady` | Know where audio files are stored |
| Playback | Play permission, listening sessions | Play events | `TrackReady` | Deliver audio, or call Catalog to grant a play |
| Gateway | Browser sessions, routing | | | Contain business rules |
| Web | What the listener sees | | | Hold tokens |

## Rules

1. One database per service. No service reads another's tables.
2. No shared domain classes. Each consumer defines the fields it needs from an event.
3. A service that is down must not stop an unrelated one. Prefer an event over a call between services.
4. A new dependency between services needs an ADR.

## Ports on the development machine

| Port | Used by |
|---|---|
| 5173 | Web (planned) |
| 8080 | Gateway (planned) |
| 8081 | Ingest |
| 8082 | Catalog (planned) |
| 8083 | Playback (planned) |
| 8088 | Edge (planned) |
| 8180 | Keycloak (planned) |
| 5432, 9092, 8333 | PostgreSQL, Kafka, object storage |

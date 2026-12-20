# Roadmap

| PI | Stage | Goal | Epics |
|---|---|---|---|
| PI-1 | Local | One slice works: upload, find, play, record | [EP-001](epics/EP-001-engineering-foundation.md), [EP-002](epics/EP-002-first-playable-slice.md) |
| PI-2 | About 1,000 users | Running in a cloud with releases and alerts | [EP-003](epics/EP-003-operate-for-real-users.md) |
| PI-3 | About 50,000 listeners | Fast under load, proven by tests | [EP-004](epics/EP-004-perform-at-fifty-thousand-listeners.md) |
| PI-4 | About 1,000,000 listeners | More than one region, at a known cost | [EP-005](epics/EP-005-scale-to-a-million-concurrent-listeners.md) |

## Order within PI-1

The system is built service by service. Each step leaves something that can be run.

| Step | Stories | Result |
|---|---|---|
| 1. Foundation | ST-001 to ST-004 | Build, CI and integration tests work |
| 2. Ingest | ST-006 to ST-010 | A file becomes streamable segments |
| 3. Catalog | ST-011 to ST-014, then ST-005 | The track can be found, and traced across services |
| 4. Gateway and login | ST-015 to ST-018 | One entry point with roles |
| 5. Playback and edge | ST-019 to ST-021 | Signed, cached audio and recorded plays |
| 6. Web app | ST-022 to ST-025 | Usable in a browser |
| 7. Proof | ST-026 and ST-027 | Automated journey and a load baseline |

## Assumptions

- This is a learning project. Becoming a product would bring licensing, royalties and probably DRM forward.
- Music is Creative Commons or the developer's own, uploaded by an administrator.
- Azure is the likely cloud. Bandwidth cost may change that in PI-2.

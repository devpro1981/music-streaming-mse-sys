---
id: ST-009
type: story
title: Publish TrackReady reliably
status: backlog
parent: FT-003
project: ingest
points: 5
pi: PI-1
depends-on: ST-008
---

# ST-009: Publish TrackReady reliably

As a developer, I want the track state and its event saved together, so that Catalog never misses a finished track.

## Acceptance criteria

- [ ] The status change and the outbox row are written in one transaction
- [ ] An event is delivered after Kafka has been unavailable
- [ ] A published event matches the contract in [the event catalogue](../../architecture/events.md)
- [ ] Delivery is at least once, and the event id is stable across retries

## Notes

See [ADR-0005](../../adr/0005-kafka-with-a-transactional-outbox.md) for the outbox.

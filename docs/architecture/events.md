# Event catalogue

Nothing publishes these events yet. This is the contract to build against in ST-009 and ST-021.

## Rules

- A topic is named `<owner>.<event>.v<version>`. The owner declares it, because brokers do not create topics automatically.
- Adding an optional field keeps the version. Removing, renaming or changing the meaning of a field needs a new topic version.
- Delivery is at least once. Consumers use `eventId` to ignore repeats, and ignore fields they do not know.
- Times are UTC in ISO 8601 format. Identifiers are UUIDs.

## `ingest.track-ready.v1`

Published by Ingest through its outbox when a track can be played. Consumed by Catalog and Playback. The key is `trackId`.

```json
{
  "eventId": "0197f0c2-7c1e-7d52-9a41-3f2f6f0f1a10",
  "occurredAt": "2026-12-20T16:03:11Z",
  "trackId": "0197f0c1-1b7a-7c9e-8f0e-5a4b8c2d9e33",
  "revision": 1,
  "title": "Example tone",
  "artist": "Test artist",
  "album": null,
  "durationMs": 211000,
  "playlistPath": "0197f0c1-1b7a-7c9e-8f0e-5a4b8c2d9e33/1/master.m3u8"
}
```

`playlistPath` is relative to the `segments` bucket. Title, artist and album are starting values. Catalog owns them afterwards.

## `playback.play-progress.v1`

Published by Playback while a listener plays a track. The key is `sessionId`, which keeps one session in order.

```json
{
  "eventId": "0197f0d0-22aa-7b11-8c5d-6e7f80910a2b",
  "occurredAt": "2026-12-20T16:10:41Z",
  "sessionId": "0197f0cf-9d10-7a3c-b1c2-d3e4f5061728",
  "trackId": "0197f0c1-1b7a-7c9e-8f0e-5a4b8c2d9e33",
  "listenedMs": 30000
}
```

`listenedMs` is the total time actually played in the session, not the position in the track. A session counts as a play once it reaches 30,000. This event has no listener id, so analytics can run without personal data. A feature that needs one must decide how it is protected.

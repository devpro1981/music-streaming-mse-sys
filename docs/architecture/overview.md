# Architecture overview

This describes the Stage 1 target. Only the Ingest skeleton and local infrastructure exist so far. The [board](../project-management/BOARD.md) shows progress.

```mermaid
flowchart LR
  browser[Browser app]
  subgraph control [Control path: small JSON requests]
    gateway[Gateway]
    catalog[Catalog]
    playback[Playback]
    ingest[Ingest]
    keycloak[Keycloak]
  end
  subgraph audio [Audio path: large files]
    edge[Edge cache]
    storage[(Object storage)]
  end
  kafka{{Kafka}}
  browser -->|API| gateway
  gateway --> keycloak
  gateway --> catalog
  gateway --> playback
  gateway --> ingest
  browser -->|segments| edge
  edge --> storage
  ingest --> storage
  ingest -->|TrackReady| kafka
  kafka -->|TrackReady| catalog
  kafka -->|TrackReady| playback
  playback -->|play events| kafka
```

Catalog, Playback and Ingest each have their own PostgreSQL database.

## The main idea

The control path decides who may play what. The audio path delivers the bytes. Services never carry audio to a listener, so their load follows play starts and not bandwidth. See [ADR-0002](../adr/0002-keep-audio-off-the-services.md) and [capacity](capacity.md).

## From upload to play

1. An administrator uploads a file. Ingest stores it and answers at once with a track id.
2. Ingest checks the file, transcodes it to HLS and writes the segments to object storage.
3. Ingest saves the finished state and a `TrackReady` event together, then publishes the event.
4. Catalog lists the track. Playback learns that it can be played.
5. The listener presses play. Playback returns a signed playlist address that expires.
6. The browser fetches the playlist and segments from the edge, which checks the signature and caches the files.
7. The browser reports progress. Playback publishes play events.

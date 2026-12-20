# Ingest design

This is the plan for ST-006 to ST-010. Update it as each story is finished.

## Job states

```mermaid
stateDiagram-v2
  [*] --> UPLOADED
  UPLOADED --> PROBING
  PROBING --> REJECTED: not playable audio
  PROBING --> TRANSCODING
  PROBING --> FAILED
  TRANSCODING --> READY
  TRANSCODING --> FAILED
  FAILED --> UPLOADED: retry
  READY --> [*]
  REJECTED --> [*]
```

`REJECTED` means the file is at fault and a retry will not help. `FAILED` means something else went wrong and a retry may work.

## Claiming work

The job table is the queue. A worker claims a job with `SELECT … FOR UPDATE SKIP LOCKED` and sets a lease time. If the service stops, the lease runs out and another worker repeats the job. Repeating is safe because each attempt writes to a new revision, and only the finished revision is announced.

This avoids holding a Kafka message open during a long transcode. FT-016 reconsiders it when workers are separated.

## Storage layout

| Bucket | Path | Served to listeners |
|---|---|---|
| `originals` | `{trackId}/source` | Never |
| `segments` | `{trackId}/{revision}/master.m3u8` | Through the edge |
| `segments` | `{trackId}/{revision}/{bitrate}/…` | Through the edge |

Failed attempts leave unused revisions behind. Cleaning them up is part of ST-010.

## API

| Request | Result |
|---|---|
| `POST /api/ingest/tracks` | `202` with the track id and status address |
| `GET /api/ingest/tracks/{id}` | Status and any failure reason |
| `POST /api/ingest/tracks/{id}/retry` | `202`, or `409` if it cannot be retried |

## Open questions

- Maximum upload size. 500 MB would cover long lossless tracks.
- Whether to keep originals after transcoding. Keeping them allows new bitrates later.

# Capacity

These are estimates to guide the design, not measurements. ST-027 records the first measurement.

**Assumptions:** 160 kbps audio, 6-second segments, tracks of 3.5 minutes, and a progress report every 30 seconds per listener.

| Load | Formula | 1,000 listeners | 50,000 | 1,000,000 | Absorbed by |
|---|---|---|---|---|---|
| Audio bandwidth | listeners × 160 kbps | 160 Mbps | 8 Gbps | 160 Gbps | Edge, later CDN |
| Segment requests | listeners ÷ 6 s | 167/s | 8,300/s | 167,000/s | Edge, later CDN |
| Play starts | listeners ÷ 210 s | 5/s | 240/s | 4,800/s | Playback |
| Progress reports | listeners ÷ 30 s | 33/s | 1,700/s | 33,000/s | Playback and Kafka |

## What this means

- Bandwidth grows fastest and probably costs the most, so it stays off the services.
- Progress reports, not play starts, set the load on Playback. Batching them in the browser is the first thing to try.
- Storage is small by comparison. A 3.5-minute track at 96 and 160 kbps takes about 6.7 MB plus its original, so 100,000 tracks need about 670 GB for segments.

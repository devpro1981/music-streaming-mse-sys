# ADR-0002: Keep audio off the services

**Status:** accepted · **Date:** 2026-12-20

## Context

At a million listeners, 160 kbps audio is about 160 Gbps. Play starts are only about 4,800 per second.

## Decision

Separate a control path (JSON through the gateway) from an audio path (segments from an edge cache backed by object storage). Audio is HLS with AAC in fragmented MP4. Playback returns a signed address, and the edge checks the signature itself. Segments are never changed after they are written.

## Consequences

- Services scale with play starts, not with bandwidth
- nginx can be replaced by a CDN without changing the services
- Access cannot be withdrawn before an address expires. DF-003 tracks this
- Replacing a track creates a new revision with a new path

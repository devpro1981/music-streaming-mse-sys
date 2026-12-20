# ADR-0007: Object storage behind an interface

**Status:** accepted · **Date:** 2026-12-20

## Context

MinIO’s community repository was archived in April 2026. The assumed cloud, Azure, has no S3 API.

## Decision

Use SeaweedFS locally through its S3 API. Services reach storage through a small interface of their own, with S3 as the first implementation. Uploads go to `originals` and output goes to `segments`.

## Consequences

- The cloud choice stays open
- Features that only one provider offers cannot be used without extending the interface
- Each implementation must pass the same contract tests. DF-002 tracks Azure

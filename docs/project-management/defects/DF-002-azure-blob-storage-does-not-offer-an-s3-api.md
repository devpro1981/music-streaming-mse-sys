---
id: DF-002
type: defect
title: Azure Blob Storage does not offer an S3 API
status: backlog
severity: medium
project: ingest
target: PI-2
---

# DF-002: Azure Blob Storage does not offer an S3 API

**Found in:** architecture review

## Problem

Local object storage speaks S3. Azure, the assumed cloud, does not.

## Impact

Code that uses an S3 client directly could not run on Azure without rework.

## Workaround

Keep every storage call behind the interface introduced in [ST-006](../stories/ST-006-upload-an-original-audio-file.md).

## Closed when

- [ ] An Azure implementation passes the same contract tests as the S3 one, or an ADR chooses a cloud with an S3 API

---
id: ST-020
type: story
title: Serve audio through a caching edge
status: backlog
parent: FT-006
project: infra
points: 5
pi: PI-1
depends-on: ST-019
---

# ST-020: Serve audio through a caching edge

As a listener, I want audio delivered from a cache, so that playback starts quickly.

## Acceptance criteria

- [ ] nginx checks the signature and expiry, and answers `403` when either is wrong
- [ ] The signature is in the path, so the relative addresses in a playlist inherit it
- [ ] The cache key leaves out the signature, so listeners share cached segments
- [ ] A second listener is served from the cache, shown by a response header
- [ ] The `segments` bucket is not reachable from a browser directly

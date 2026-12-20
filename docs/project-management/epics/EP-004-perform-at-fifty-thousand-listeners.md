---
id: EP-004
type: epic
kind: enabler
title: Perform at fifty thousand listeners
status: backlog
pi: PI-3
---

# EP-004: Perform at fifty thousand listeners

## Epic hypothesis

For a growing audience, caching, a dedicated search engine and repeatable load tests keep play and search fast, with each component added because a measurement called for it.

## Leading indicators

- 95th percentile latency of play grants and search
- CDN hit rate

## Minimum viable product

- Load tests that find the first bottleneck, and the change that removes it

## Exit criteria

- [ ] 50,000 simulated listeners hold the agreed latency for one hour
- [ ] Each new component has an ADR with before and after measurements

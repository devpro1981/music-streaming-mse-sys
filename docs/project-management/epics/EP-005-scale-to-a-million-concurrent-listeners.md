---
id: EP-005
type: epic
kind: business
title: Scale to a million concurrent listeners
status: backlog
pi: PI-4
---

# EP-005: Scale to a million concurrent listeners

## Epic hypothesis

For listeners worldwide, more than one region with partitioned data keeps play working when a region fails, at a known cost per listener.

## Leading indicators

- Play starts that succeed during a region failure
- Delivery cost per listening hour

## Minimum viable product

- Two regions serving reads, with one tested failover

## Exit criteria

- [ ] 1,000,000 simulated listeners are served on the control path
- [ ] A region failure is rehearsed and play continues
- [ ] Cost per listening hour is measured

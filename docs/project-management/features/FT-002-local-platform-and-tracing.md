---
id: FT-002
type: feature
kind: enabler
title: Local platform and tracing
status: backlog
parent: EP-001
pi: PI-1
value: 5
urgency: 8
enablement: 13
size: 5
---

# FT-002: Local platform and tracing

## Benefit hypothesis

Real PostgreSQL, Kafka and object storage in tests, plus traces, expose integration faults early.

## Acceptance criteria

- [x] Integration tests start their own dependencies
- [ ] A trace crosses an HTTP call and a Kafka message

## Out of scope

Dashboards and alerts, which are [FT-013](../features/FT-013-service-levels-and-alerting.md).

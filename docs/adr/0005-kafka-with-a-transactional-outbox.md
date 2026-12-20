# ADR-0005: Kafka with a transactional outbox

**Status:** accepted · **Date:** 2026-12-20

## Context

Services need to share facts without calling each other. Play events will reach tens of thousands per second and must be replayable. RabbitMQ is familiar but does not keep messages for replay by default.

## Decision

Use Kafka for all events. Where an event reports a database change, write it to an outbox table in the same transaction and publish it from there. Consumers must handle the same event more than once. Topic names end in a version.

## Consequences

- A finished track is never lost between the database and Kafka
- Events can arrive twice, so every consumer needs a test for it
- Kafka is heavier to run locally than a simple queue
- High-volume play events go to Kafka directly, without an outbox, and may rarely be lost

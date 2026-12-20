# ADR-0001: One repository for independent services

**Status:** accepted · **Date:** 2026-12-20

## Context

The system starts as microservices because learning how to run them is a goal. One developer works on all of them with Claude Code.

## Decision

Keep all services, the web app, infrastructure, docs and backlog in one repository. Services stay independent: they share no database, no domain code and no runtime library of our own. They integrate only through HTTP contracts and Kafka events. Start with three services and a gateway.

## Consequences

- One change can update a contract, both sides of it and its docs
- The boundary between services depends on discipline, because the compiler would allow a shared module
- A modular monolith would be faster to build at this size. That cost is accepted for the learning
- CI must build only affected projects once the build becomes slow

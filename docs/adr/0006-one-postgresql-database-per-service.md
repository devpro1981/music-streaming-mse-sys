# ADR-0006: One PostgreSQL database per service

**Status:** accepted · **Date:** 2026-12-20

## Context

Shared tables would tie the services together. A database server per service is too much for a laptop.

## Decision

Run one PostgreSQL server locally with a separate database and login for each service. A service reads another service’s data only through its API or events. Each service owns its migrations, using Flyway.

## Consequences

- Databases can move to separate servers without code changes
- Some data is copied between services and is briefly out of date
- Reports across services need events, not joins

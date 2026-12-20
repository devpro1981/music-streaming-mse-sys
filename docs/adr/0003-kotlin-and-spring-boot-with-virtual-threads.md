# ADR-0003: Kotlin and Spring Boot with virtual threads

**Status:** accepted · **Date:** 2026-12-20

## Context

The developer has deep JVM experience. Most work in the services waits on a database, Kafka or storage.

## Decision

Use Kotlin with Spring Boot 4.2 on Java 25, Spring MVC and virtual threads. Do not use WebFlux. Versions live in `gradle/libs.versions.toml`.

## Consequences

- Code stays in plain blocking style and is easy to debug
- Database connections, not threads, become the limit, so pools need deliberate sizes
- Spring Boot 4.2 has free support until 31 December 2027, so plan an upgrade before then
- Spring Cloud must be a release that supports this Spring Boot version

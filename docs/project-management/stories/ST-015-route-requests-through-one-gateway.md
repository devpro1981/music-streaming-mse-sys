---
id: ST-015
type: story
title: Route requests through one gateway
status: backlog
parent: FT-005
project: gateway
points: 3
pi: PI-1
depends-on: ST-012
---

# ST-015: Route requests through one gateway

As a developer, I want one address for the browser, so that services can move without changing the web app.

## Acceptance criteria

- [ ] The `gateway` project is in the Gradle build and CI
- [ ] Catalog and Ingest are reachable through it
- [ ] Timeouts are set, and a stopped service returns `503` quickly
- [ ] The Spring Cloud release used supports the Spring Boot version in this repository

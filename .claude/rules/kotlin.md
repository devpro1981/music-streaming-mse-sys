---
paths:
  - "services/**/*.kt"
  - "**/*.gradle.kts"
---

# Kotlin services

- Spring MVC with virtual threads. No WebFlux and no coroutines in request handling.
- Package by feature (`ingest.upload`, `ingest.transcode`), not by layer.
- Constructor injection only. Configuration in `@ConfigurationProperties` data classes.
- JSON is Jackson 3 (`tools.jackson.*`). Customise it with `JsonMapperBuilderCustomizer`. Do not add Jackson 2 databind or define an `ObjectMapper` bean.
- Keep JPA entities inside their feature package. Controllers return their own response types. Keep `spring.jpa.open-in-view` off.
- Schema changes are Flyway migrations. Never edit a migration that has been merged.
- Set a timeout on every outgoing call and every external process.
- Test behaviour through the public API of a feature. Use real PostgreSQL, Kafka and storage for integration tests, not in-memory substitutes.

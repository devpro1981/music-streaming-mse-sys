---
id: ST-003
type: story
title: Enforce Kotlin style and static analysis
status: backlog
parent: FT-001
project: workspace
points: 3
pi: PI-1
depends-on: ST-001
---

# ST-003: Enforce Kotlin style and static analysis

As a developer, I want formatting and common mistakes checked by the build, so that reviews can focus on design.

## Acceptance criteria

- [ ] ktlint and Detekt run as part of `./gradlew build`
- [ ] The chosen versions support the Kotlin version in `gradle/libs.versions.toml`
- [ ] Shared build settings live in one convention plugin

## Notes

If Detekt does not support this Kotlin version yet, record a defect and continue with ktlint alone.

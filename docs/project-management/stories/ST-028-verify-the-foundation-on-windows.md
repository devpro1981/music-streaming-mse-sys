---
id: ST-028
type: story
title: Verify the foundation on Windows
status: backlog
parent: FT-001
project: workspace
points: 2
pi: PI-1
depends-on:
---

# Verify the foundation on Windows

As a developer, I want the foundation to work on my Windows machine too, so that I can switch machines between sessions.

## Acceptance criteria

- [ ] `.\gradlew.bat build` passes
- [ ] The Compose stack starts with every container healthy
- [ ] `node tools/check.mjs` and `node --test "tools/*.test.mjs"` pass
- [ ] The versions that worked are recorded in [the development setup guide](../../guides/development-setup.md)

## Notes

Deferred until Windows is needed for development. If the Gradle download stalls, see the development setup guide.

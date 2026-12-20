---
id: ST-002
type: story
title: Publish to GitHub with passing CI
status: done
parent: FT-001
project: workspace
points: 2
pi: PI-1
depends-on: ST-001
---

# ST-002: Publish to GitHub with passing CI

As a developer, I want the repository on my personal GitHub account with automatic checks, so that a broken change is caught before it is merged.

## Acceptance criteria

- [x] The repository is on GitHub with `main` as the default branch
- [x] Both CI jobs pass

## Notes

The remote repository already exists. The foundation is added on the `feature/init-implement` branch, so this story ends with its pull request into `main`.

Closed 2026-12-20. `origin` reports `main` as its default branch, and pull request #1 is merged into it. The developer confirmed that both CI jobs passed on that pull request. Branch protection and secret scanning were deferred to [ST-029](ST-029-protect-main-and-scan-for-secrets.md).

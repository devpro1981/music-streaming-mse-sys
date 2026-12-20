---
id: ST-029
type: story
title: Protect main and scan for secrets
status: backlog
parent: FT-001
project: workspace
points: 1
pi: PI-1
depends-on: ST-002
---

# ST-029: Protect main and scan for secrets

As a developer, I want `main` to accept only reviewed, passing changes and pushed secrets to be caught, so that a broken change or a leaked credential does not reach `main`.

## Acceptance criteria

- [ ] A direct push to `main` is refused, and a pull request cannot be merged until both CI jobs pass, where the GitHub plan allows it
- [ ] A push that contains a test secret is blocked or reported by secret scanning or an equivalent check

## Notes

Split from [ST-002](ST-002-publish-to-github-with-passing-ci.md) on 2026-12-20, when the developer chose to defer these two criteria.

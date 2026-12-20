---
id: ST-002
type: story
title: Publish to GitHub with passing CI
status: ready
parent: FT-001
project: workspace
points: 2
pi: PI-1
depends-on: ST-001
---

# ST-002: Publish to GitHub with passing CI

As a developer, I want the repository on my personal GitHub account with automatic checks, so that a broken change is caught before it is merged.

## Acceptance criteria

- [ ] The repository is on GitHub with `main` as the default branch
- [ ] Both CI jobs pass
- [ ] `main` requires a pull request with passing checks, where the GitHub plan allows it
- [ ] Secret scanning or an equivalent check is on

## Notes

The remote repository already exists. The foundation is added on the `feature/init-implement` branch, so this story ends with its pull request into `main`.

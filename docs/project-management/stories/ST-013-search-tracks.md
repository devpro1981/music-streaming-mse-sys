---
id: ST-013
type: story
title: Search tracks
status: backlog
parent: FT-004
project: catalog
points: 3
pi: PI-1
depends-on: ST-012
---

# ST-013: Search tracks

As a listener, I want to search by title, artist or album, so that I can find a track I know.

## Acceptance criteria

- [ ] PostgreSQL full-text search covers the three fields, with title matches first
- [ ] Accented and unaccented spellings match
- [ ] Results return within 100 ms at the 95th percentile with 100,000 generated tracks on the development machine

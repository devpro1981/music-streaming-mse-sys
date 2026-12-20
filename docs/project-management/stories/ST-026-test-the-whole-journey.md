---
id: ST-026
type: story
title: Test the whole journey
status: backlog
parent: FT-008
project: workspace
points: 5
pi: PI-1
depends-on: ST-021, ST-024, ST-025
---

# ST-026: Test the whole journey

As a developer, I want one automated test from upload to recorded play, so that a change that breaks the slice is caught.

## Acceptance criteria

- [ ] The test uploads a generated tone, waits for it, plays it in a browser and finds the recorded play
- [ ] It starts from empty volumes and runs in CI
- [ ] It confirms that segment requests go to the edge only

## Notes

Generate the tone with ffmpeg, so that no licensed music is in the repository.

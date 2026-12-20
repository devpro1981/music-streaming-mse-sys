# ADR-0004: React for the web app

**Status:** accepted · **Date:** 2026-12-20

## Context

The app needs a player that survives navigation. A streaming product is likely to need mobile apps later. Angular is also familiar to the developer.

## Decision

Use React, TypeScript and Vite, with hls.js for playback. The player lives outside the router.

## Consequences

- Skills and some logic carry over to React Native
- React leaves routing, data fetching and forms to us, so choices need to be recorded
- Angular would have offered more structure from the start

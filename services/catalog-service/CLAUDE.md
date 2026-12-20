# Catalog service

Read `catalog-handover.md` in this folder before changing anything here. The workspace rules also apply.

- Owns track details after a track is ready. It never stores or returns audio locations.
- `TrackReady` can arrive twice or out of order. Handle both.
- Search is PostgreSQL full-text search. A search engine needs an ADR and a measurement (FT-015).

# Ingest service

Read `ingest-handover.md` in this folder before changing anything here. The workspace rules also apply.

- Owns uploads, jobs and everything in object storage. It does not own track details once a track is ready.
- Stream files. Never hold a whole upload in memory.
- Treat every uploaded file as hostile: run ffprobe and ffmpeg with a time limit, no network access and fixed arguments, never through a shell.
- Segment paths are never overwritten. New output gets a new revision.
- The design and job states are in `docs/design.md`.

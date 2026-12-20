# Playback service

Read `playback-handover.md` in this folder before changing anything here. The workspace rules also apply.

- Never deliver or proxy audio.
- Granting a play must not call another service. Playback keeps its own copy of what it needs from `TrackReady`.
- Never log signed addresses or the signing secret.

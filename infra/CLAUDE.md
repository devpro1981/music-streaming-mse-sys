# Infrastructure

Read `infra-handover.md` in this folder before changing anything here. The workspace rules also apply.

- Pin every image to an exact version, and record the reason when holding one back.
- Bind local ports to `127.0.0.1`.
- Give every container a health check, so that `up --wait` means ready.
- Add a container only in the story that needs it.
- Never run `down -v` without asking. It deletes local data.

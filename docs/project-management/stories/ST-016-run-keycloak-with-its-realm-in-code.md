---
id: ST-016
type: story
title: Run Keycloak with its realm in code
status: backlog
parent: FT-005
project: infra
points: 3
pi: PI-1
depends-on: ST-001
---

# ST-016: Run Keycloak with its realm in code

As a developer, I want identity settings stored in the repository, so that every environment is set up the same way.

## Acceptance criteria

- [ ] Keycloak runs from the local Compose file with its own database
- [ ] The realm, the client, and the `listener` and `admin` roles are imported at start
- [ ] No real credentials are committed

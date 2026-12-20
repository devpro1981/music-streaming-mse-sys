---
id: ST-017
type: story
title: Sign in and out
status: backlog
parent: FT-005
project: gateway
points: 5
pi: PI-1
depends-on: ST-015, ST-016
---

# ST-017: Sign in and out

As a listener, I want to sign in and out, so that my listening belongs to me.

## Acceptance criteria

- [ ] Sign-in uses the authorization code flow with PKCE
- [ ] Tokens stay in the gateway. The browser has an `HttpOnly`, `SameSite` session cookie
- [ ] Requests that change data are protected against CSRF
- [ ] Signing out ends the Keycloak session too

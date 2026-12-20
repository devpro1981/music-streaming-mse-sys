# ADR-0008: Keycloak and a gateway that holds tokens

**Status:** accepted · **Date:** 2026-12-20

## Context

Login is easy to get wrong. Tokens stored in a browser can be stolen by injected scripts.

## Decision

Use Keycloak for identity. Spring Cloud Gateway signs users in, keeps the tokens and gives the browser an `HttpOnly` session cookie. Services validate the token that the gateway passes on.

## Consequences

- No password handling in our code
- The gateway keeps session state, which needs shared storage before a second instance runs
- Keycloak is another system to operate and upgrade

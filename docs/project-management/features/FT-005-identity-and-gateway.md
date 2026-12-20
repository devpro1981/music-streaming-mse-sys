---
id: FT-005
type: feature
kind: enabler
title: Identity and gateway
status: backlog
parent: EP-002
pi: PI-1
value: 8
urgency: 8
enablement: 13
size: 8
---

# FT-005: Identity and gateway

## Benefit hypothesis

A single entry point with standard login keeps tokens out of the browser and security code out of the services.

## Acceptance criteria

- [ ] A user can sign in and out
- [ ] The browser holds only a session cookie
- [ ] Upload is limited to admins, and services reject requests without a valid token

## Out of scope

Social login and self-service account pages.

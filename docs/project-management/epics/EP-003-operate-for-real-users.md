---
id: EP-003
type: epic
kind: business
title: Operate for real users
status: backlog
pi: PI-2
---

# EP-003: Operate for real users

## Epic hypothesis

For the first thousand or so users, running on Kubernetes behind a real CDN makes the service available outside a laptop and shows what operating it involves.

## Leading indicators

- Availability of sign-in and play
- Time to restore after a failed release

## Minimum viable product

- One cloud region, automated releases, playlists

## Exit criteria

- [ ] A release reaches production without manual steps and can be rolled back
- [ ] Alerts fire on failed play starts before a user reports them

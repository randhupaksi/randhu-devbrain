---
name: api-rate-limits
description: "Specify server quota accounting and 429 responses. Use when the decision depends on quota subject, accounting window and replica topology."
---

# API Rate Limits

Specify server quota accounting and 429 responses. Start from the project’s quota subject, accounting window and replica topology. Check the installed version against its [reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429) when behavior depends on the platform.

Map trusted identity and endpoint cost to a bounded key. Define burst and sustained limits, atomic shared accounting, expiry and behavior when the limiter is unavailable. Distinguish caller quota exhaustion from service overload. Give clients a meaningful retry time where available.

## Evidence

Use a fake clock and concurrent callers across two replicas. Check isolation, boundary bursts, recovery and consistent retry hints. Restrict traffic to synthetic fixtures.



## Routing boundary

“Respect a remote provider retry delay in an outbound client” belongs to `external-service-integrations`. Use that specialist only when this separate outcome is requested.

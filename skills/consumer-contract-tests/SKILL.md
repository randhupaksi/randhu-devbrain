---
name: consumer-contract-tests
description: "Verify consumer expectations against a provider. Use when the decision depends on consumer requests, response usage and provider states."
---

# Consumer Contract Tests

Verify consumer expectations against a provider. Start from the project’s consumer requests, response usage and provider states. Check the installed version against its [reference](https://docs.pact.io/getting_started/how_pact_works) when behavior depends on the platform.

Capture actual consumer behavior against a controlled interaction. Match only relied upon fields and semantics. Replay that artifact against the provider with isolated state setup, including error responses. Track which provider and consumer revisions were verified together.

## Evidence

Remove a required field in a synthetic response and confirm the right interaction fails. Accept unrelated additions where allowed. Distinguish mock success from provider verification and avoid publishing to external brokers without authorization.



## Routing boundary

“Choose a compatible replacement field and deprecation policy” belongs to `api-contracts`. Use that specialist only when this separate outcome is requested.

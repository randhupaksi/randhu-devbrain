---
name: bff-composition
description: "Compose a client specific response from several services. Use when the decision depends on client critical fields, upstream budgets and failure contracts."
---

# Backend for Frontend

Compose a client specific response from several services. Start from the project’s client critical fields, upstream budgets and failure contracts. Check the installed version against its [reference](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends) when behavior depends on the platform.

Separate required and optional sources with the consumer. Bound independent calls under one deadline and propagate caller scope. Distinguish unavailable, empty and forbidden states. Avoid moving domain writes into the aggregator. Respect the accepted client schema for degraded results.

## Evidence

Simulate optional timeout, mandatory failure and caller cancellation. Inspect response shape, remaining calls and isolation across viewers. Never disguise missing critical data as an empty success.



## Routing boundary

“Implement retry semantics for a single provider adapter” belongs to `external-service-integrations`. Use that specialist only when this separate outcome is requested.

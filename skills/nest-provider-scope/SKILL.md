---
name: nest-provider-scope
description: "Isolate NestJS request context in provider graphs. Use when the decision depends on module exports, injection tokens and provider scope."
---

# NestJS Provider Scope

Isolate NestJS request context in provider graphs. Start from the project’s module exports, injection tokens and provider scope. Check the installed version against its [reference](https://docs.nestjs.com/fundamentals/injection-scopes) when behavior depends on the platform.

Resolve injection tokens through imports and exports before adding a registration. Trace request scope up the consumer chain. Prefer explicit per call context for stateless singletons where feasible. Avoid storing a current user in shared instances or rebuilding heavy pools per request.

## Evidence

Interleave two synthetic request identities with a barrier. Verify contextual values stay separate and shared infrastructure retains its intended lifetime.



## Routing boundary

“Define translation fallback order for unsupported locales” belongs to `internationalization-localization`. Use that specialist only when this separate outcome is requested.

---
name: openapi-client-generation
description: "Reproduce typed client generation from OpenAPI. Use when the decision depends on schema revision, generator version and consumer overrides."
---

# OpenAPI Client Generation

Reproduce typed client generation from OpenAPI. Start from the project’s schema revision, generator version and consumer overrides. Check the installed version against its [reference](https://openapi-generator.tech/docs/configuration/) when behavior depends on the platform.

Identify the canonical schema and pin generator, templates and options. Inspect operation IDs, nullable versus absent properties, discriminators and date mappings. Generate into an isolated directory and diff public types and serialized requests. Keep customization in supported hooks or adapters.

## Evidence

Regenerate twice from identical inputs and compare output. Compile a consumer and round trip omitted, null and unknown enum fixtures. Flag incompatible source changes before replacing committed output.



## Routing boundary

“Decide whether changing an optional wire date to required is compatible” belongs to `api-contracts`. Use that specialist only when this separate outcome is requested.

---
name: feature-flag-rollout
description: "Keep feature targeting stable across web requests. Use when the decision depends on flag rules, targeting identity and fallback values."
---

# Feature Flag Rollout

Keep feature targeting stable across web requests. Start from the project’s flag rules, targeting identity and fallback values. Check the installed version against its [reference](https://openfeature.dev/specification/sections/evaluation-context/) when behavior depends on the platform.

Choose a stable targeting key and define the anonymous to authenticated transition. Evaluate once per relevant request scope and carry the permitted decision into initial rendering. Partition caches where needed. Specify fallback, kill switch, expiry and removal owner. Preserve server access controls regardless of variant.

## Evidence

Use synthetic cohorts across repeated loads, login, provider failure and rollback. Check exposure only on actual use and confirm disabled paths remain functional. Live targeting changes require authorization.



## Routing boundary

“Define deduplicated exposure events for an already assigned cohort” belongs to `analytics-events`. Use that specialist only when this separate outcome is requested.

## Conditional handoffs

- Use it for a distinct shared-cache decision. Pass trusted targeting identity and variant-dependent representation dimensions. Route the separate outcome to `server-caching`.

---
name: analytics-events
description: "Define browser event semantics and deduplication. Use when the decision depends on user journey, consent state and event consumers."
---

# Analytics Events

Define browser event semantics and deduplication. Start from the project’s user journey, consent state and event consumers. Check the installed version against its [reference](https://developers.google.com/analytics/devguides/collection/ga4/events) when behavior depends on the platform.

Choose the business moment and source of truth for each event. Separate attempts, confirmation and impressions. Specify permitted properties and a stable deduplication scope. Account for route changes, retries and consent withdrawal. Keep personal fields out of event payloads.

## Evidence

Use a local collector with synthetic actions, repeated renders, failure and retry. Compare event order and counts with consent granted and denied. Avoid live analytics emission.



## Routing boundary

“Map retention and deletion obligations across analytics stores” belongs to `privacy-data-flow`. Use that specialist only when this separate outcome is requested.

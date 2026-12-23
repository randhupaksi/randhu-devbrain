---
name: privacy-data-flow
description: "Trace personal data collection, retention and removal. Use when the decision depends on field purposes, processing destinations and retention policy."
---

# Privacy Data Flow

Trace personal data collection, retention and removal. Start from the project’s field purposes, processing destinations and retention policy. Check the installed version against its [reference](https://www.w3.org/TR/privacy-principles/) when behavior depends on the platform.

Map each field through collection, derived stores, queues, telemetry, backups and processors. Identify unnecessary copies and distinguish pseudonymous identifiers from anonymous data. Use approved retention rules and record unknown policy decisions. Keep real records and live deletion outside design work.

## Evidence

With synthetic identities trace opt out, deletion propagation and restoration from backup. Identify exceptions, replay safeguards and minimal completion evidence. Avoid legal conclusions or client data in reports.



## Routing boundary

“Specify a deduplicated conversion event for an approved anonymous metric” belongs to `analytics-events`. Use that specialist only when this separate outcome is requested.

## Conditional handoffs

- Use it for a distinct threat review. Pass confirmed data stores, trust transitions, access controls, and unresolved retention assumptions. Route the separate outcome to `web-threat-model`.

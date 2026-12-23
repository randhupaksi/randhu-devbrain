---
name: webhook-publishing
description: "Design outbound subscription delivery and replay. Use when the decision depends on subscriber contract, event schema and delivery ledger."
---

# Webhook Publishing

Design outbound subscription delivery and replay. Start from the project’s subscriber contract, event schema and delivery ledger. Check the installed version against its [reference](https://docs.stripe.com/webhooks) when behavior depends on the platform.

Record immutable event identity and schema version separately from delivery attempts per subscriber. Verify destination ownership and enforce approved egress and redirect rules. Use established signing libraries and per destination credentials. Bound retries and expose redacted delivery status. Require explicit authorization for external sends.

## Evidence

Use local sinks for two subscribers with one timeout. Replay only the affected delivery while preserving event identity. Check disabled subscriptions and avoid storing sensitive payloads in logs.



## Routing boundary

“Verify and deduplicate inbound provider callbacks before acceptance” belongs to `external-service-integrations`. Use that specialist only when this separate outcome is requested.

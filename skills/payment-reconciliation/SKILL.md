---
name: payment-reconciliation
description: "Reconcile asynchronous payment and order states. Use when the decision depends on provider lifecycle, order mapping and event history."
---

# Payment Reconciliation

Reconcile asynchronous payment and order states. Start from the project’s provider lifecycle, order mapping and event history. Check the installed version against its [reference](https://docs.stripe.com/payments/paymentintents/lifecycle) when behavior depends on the platform.

Use documented provider states and synthetic events. Keep browser redirects provisional. Verify authentic server events and reconcile ambiguous or stale updates against the authoritative payment record including amount, currency and order identity. Separate authorization, capture, refund and fulfillment. Require explicit approval for payment changes or operations.

## Evidence

Model duplicate delivery, late failure, pending authentication and timeout after acceptance. Require a durable once per order fulfillment decision. Hold mismatches for review and avoid real charges, retries or refunds.



## Routing boundary

“Design signature verification and transport acknowledgement for a generic inbound webhook” belongs to `external-service-integrations`. Use that specialist only when this separate outcome is requested.

## Conditional handoffs

- Use it for a distinct cart decision. Pass the accepted server revision, line identity, and amount mismatch blocking payment. Route the separate outcome to `cart-reconciliation`.

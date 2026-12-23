---
name: cart-reconciliation
description: "Reconcile storefront cart lines and server totals. Use when the decision depends on cart revision, line identity and mutation responses."
---

# Cart Reconciliation

Reconcile storefront cart lines and server totals. Start from the project’s cart revision, line identity and mutation responses. Check the installed version against its [reference](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage) when behavior depends on the platform.

Identify lines by server identity, including attributes and selling plans. Serialize dependent changes or reconcile against a versioned response. After an ambiguous write refetch before retrying. Treat inventory warnings and authoritative discounts as part of the outcome. Keep checkout blocked on unresolved totals.

## Evidence

Simulate rapid quantity changes, identical variants with distinct options and a stock reduction. Confirm displayed totals match the final server cart after failure and refresh. Use synthetic carts.



## Routing boundary

“Resolve available product options on a detail page before adding to cart” belongs to `product-variants`. Use that specialist only when this separate outcome is requested.

## Conditional handoffs

- Use it for a distinct payment decision. Pass the authoritative cart revision, final amount, currency, and order identity. Route the separate outcome to `payment-reconciliation`.

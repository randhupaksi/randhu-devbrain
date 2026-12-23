---
name: product-variants
description: "Resolve purchasable variants from option combinations. Use when the decision depends on variant matrix, selected options and deep links."
---

# Product Variants

Resolve purchasable variants from option combinations. Start from the project’s variant matrix, selected options and deep links. Check the installed version against its [reference](https://shopify.dev/docs/storefronts/themes/product-merchandising/variants) when behavior depends on the platform.

Use stable variant identities and distinguish nonexistent combinations from sold out variants. Recompute compatible choices from the whole selection. Update price, image, availability and URL from one resolved variant. Preserve explicit choices and explain unavailable options without silently substituting another product.

## Evidence

Open a specific variant link, choose an invalid combination and simulate a stock change. Verify submitted identity matches displayed price and selection, including keyboard interaction and unavailable states.



## Routing boundary

“Reconcile cart totals after server discounts and quantity edits” belongs to `cart-reconciliation`. Use that specialist only when this separate outcome is requested.

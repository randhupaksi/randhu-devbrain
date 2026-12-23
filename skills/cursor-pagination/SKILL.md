---
name: cursor-pagination
description: "Design stable cursor traversal across mutations. Use when the decision depends on ordering columns, filters, access scope and page contract."
---

# Cursor Pagination

Design stable cursor traversal across mutations. Start from the project’s ordering columns, filters, access scope and page contract. Check the installed version against its [reference](https://relay.dev/graphql/connections.htm) when behavior depends on the platform.

Specify a total order with a unique tie breaker, null policy and matching seek predicate. Bind opaque cursors to filter and sort context and recheck authorization on every request. Define live versus snapshot behavior for mutable sort keys. Fetch one extra row when deriving more pages.

## Evidence

Walk both directions across tied keys with inserts and deletes. Check empty and final pages, changed filters and invalid cursors. State which concurrent changes can still move records.



## Routing boundary

“Tune the execution plan of the fixed seek query without changing cursor semantics” belongs to `database-query-optimization`. Use that specialist only when this separate outcome is requested.

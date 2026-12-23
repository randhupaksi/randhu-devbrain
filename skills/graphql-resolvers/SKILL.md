---
name: graphql-resolvers
description: "Bound GraphQL resolver fanout and partial failures. Use when the decision depends on selection sets, field nullability and loader cache scope."
---

# GraphQL Resolvers

Bound GraphQL resolver fanout and partial failures. Start from the project’s selection sets, field nullability and loader cache scope. Check the installed version against its [reference](https://graphql.org/learn/best-practices/) when behavior depends on the platform.

Trace a representative operation from parent rows to nested fields. Batch by authorized scope per request, reordering results to the input keys including missing rows. Preserve field errors and null propagation according to the schema. Keep schema evolution a separate decision.

## Evidence

Compare call counts for one and many parents with duplicate keys. Include a missing record and a second viewer. Check the exact error path and surviving sibling fields.



## Routing boundary

“Plan a compatible change to the public nullability of an author field” belongs to `api-contracts`. Use that specialist only when this separate outcome is requested.

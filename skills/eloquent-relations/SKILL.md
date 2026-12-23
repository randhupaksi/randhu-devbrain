---
name: eloquent-relations
description: "Correct Eloquent relation loading and serialization. Use when the decision depends on model keys, relationship definitions and resource projection."
---

# Eloquent Relationships

Correct Eloquent relation loading and serialization. Start from the project’s model keys, relationship definitions and resource projection. Check the installed version against its [reference](https://laravel.com/php/docs/eloquent-relationships) when behavior depends on the platform.

Trace model keys through constrained selects, eager loads and resources. Keep the keys needed to hydrate both sides. Match filtering of parents to the intended related subset. Guard optional relation output with loaded state and preserve tenant and soft delete scopes.

## Evidence

Use parents with zero, one and multiple children. Compare associated IDs and serialized fields, then check query counts as parent count grows. Distinguish missing links from lazy loads.



## Routing boundary

“Analyze a slow database execution plan for a single existing query” belongs to `database-query-optimization`. Use that specialist only when this separate outcome is requested.

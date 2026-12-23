---
name: document-modeling
description: "Choose document embedding and reference boundaries. Use when the decision depends on read patterns, write frequency and cardinality estimates."
---

# Document Modeling

Choose document embedding and reference boundaries. Start from the project’s read patterns, write frequency and cardinality estimates. Check the installed version against its [reference](https://www.mongodb.com/docs/manual/data-modeling/concepts/embedding-vs-references/) when behavior depends on the platform.

List the invariants that need atomic updates. Embed bounded data read and edited together. Model unbounded or independently changing children separately. Specify who refreshes duplicates and how readers interpret missing or stale references. Check the actual database limits.

## Evidence

Model a high cardinality parent and concurrent edits. Compare document growth, write amplification and read counts, including a deleted reference. Preserve access checks during expansion.



## Routing boundary

“Plan a relational foreign key migration for activity records” belongs to `database-engineering`. Use that specialist only when this separate outcome is requested.

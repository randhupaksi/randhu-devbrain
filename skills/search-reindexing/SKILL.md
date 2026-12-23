---
name: search-reindexing
description: "Migrate search indexes while preserving query behavior. Use when the decision depends on analyzer settings, document identity and write stream."
---

# Search Reindexing

Migrate search indexes while preserving query behavior. Start from the project’s analyzer settings, document identity and write stream. Check the installed version against its [reference](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reindex-indices) when behavior depends on the platform.

Build a versioned destination with explicit mappings. Capture concurrent changes from a known watermark including tombstones. Reconcile before switching aliases and keep the old index current for rollback. Treat live changes as separately authorized operations.

## Evidence

Compare representative ranked queries, filters, tenant visibility and deleted IDs in a synthetic index. Check replay idempotence and a reversal after post switch writes. Equal counts alone miss stale documents.



## Routing boundary

“Optimize a relational query plan for the source table” belongs to `database-query-optimization`. Use that specialist only when this separate outcome is requested.

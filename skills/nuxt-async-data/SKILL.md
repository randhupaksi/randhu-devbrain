---
name: nuxt-async-data
description: "Align Nuxt async data keys and SSR payload reuse. Use when the decision depends on page params, fetch handler, payload keys and refresh rules."
---

# Nuxt Async Data

Align Nuxt async data keys and SSR payload reuse. Start from the project’s page params, fetch handler, payload keys and refresh rules. Check the installed version against its [reference](https://nuxt.com/docs/api/composables/use-async-data) when behavior depends on the platform.

Compare server keys to hydration keys and list callers sharing each key. Include resource identity and relevant scope without credentials. Keep options compatible for shared entries. Return defined data from side effect free handlers and use the installed version's reactive key or refresh mechanism.

## Evidence

Inspect request counts on hydration and rapid navigation between two slugs. Check that stale results cannot populate a different entry and empty responses have explicit meaning.



## Routing boundary

“Plan invalidation for a shared backend response cache” belongs to `server-caching`. Use that specialist only when this separate outcome is requested.

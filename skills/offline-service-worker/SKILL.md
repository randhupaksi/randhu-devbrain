---
name: offline-service-worker
description: "Manage offline caches and service worker upgrades. Use when the decision depends on worker scope, cache versions and request classifications."
---

# Offline Service Worker

Manage offline caches and service worker upgrades. Start from the project’s worker scope, cache versions and request classifications. Check the installed version against its [reference](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) when behavior depends on the platform.

Classify immutable assets, navigations and private responses. Default private requests to network only. Stage a complete version before activation, coordinate old tabs with new assets and retire only caches owned by this worker. Keep retryable writes separate from read fallbacks.

## Evidence

Use two tabs spanning an upgrade, an interrupted install and a signed out offline reload. Confirm a working shell survives failure without exposing previous user data.



## Routing boundary

“Design invalidation of server response entries after publish” belongs to `server-caching`. Use that specialist only when this separate outcome is requested.

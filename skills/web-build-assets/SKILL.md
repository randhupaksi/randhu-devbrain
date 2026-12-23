---
name: web-build-assets
description: "Resolve production bundle paths and missing chunks. Use when the decision depends on bundler version, public base, output manifest and HTML."
---

# Web Build Assets

Resolve production bundle paths and missing chunks. Start from the project’s bundler version, public base, output manifest and HTML. Check the installed version against its [reference](https://vite.dev/guide/build.html) when behavior depends on the platform.

Follow a failing asset URL from emitted markup to chunk graph, configured base and deployed path. Separate compile time substitutions from runtime configuration. Preserve previous hashed assets during rollout for old tabs. Check fallback rules so missing scripts never resolve to HTML.

## Evidence

Serve the production build at the real path prefix in a local fixture. Deep link and trigger a lazy import. Check content types, cache headers and previous version navigation before proposing rollout.



## Routing boundary

“Measure and reduce JavaScript execution time for valid loaded bundles” belongs to `frontend-performance`. Use that specialist only when this separate outcome is requested.

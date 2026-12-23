---
name: ssr-hydration
description: "Diagnose mismatches during the first browser render. Use when the decision depends on server HTML, parsed DOM, initial data and browser render."
---

# SSR Hydration

Diagnose mismatches during the first browser render. Start from the project’s server HTML, parsed DOM, initial data and browser render. Check the installed version against its [reference](https://react.dev/reference/react-dom/client/hydrateRoot) when behavior depends on the platform.

Find the first divergent node before effects run. Compare raw markup with browser parsing, then check locale, time, random IDs, feature flags and browser storage. Serialize a stable initial snapshot or defer browser preferences until after attachment. Reserve layout space for deferred content.

## Evidence

Repeat with different time zones and stored preferences. Compare first markup and post mount behavior, including focus and events. Avoid blanket warning suppression.



## Routing boundary

“Define the locale and currency fallback rules across the app” belongs to `internationalization-localization`. Use that specialist only when this separate outcome is requested.

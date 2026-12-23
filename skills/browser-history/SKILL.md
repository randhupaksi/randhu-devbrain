---
name: browser-history
description: "Repair history entries and Back or Forward navigation. Use when the decision depends on router hooks, entry state and restoration rules."
---

# Browser History

Repair history entries and Back or Forward navigation. Start from the project’s router hooks, entry state and restoration rules. Check the installed version against its [reference](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API) when behavior depends on the platform.

Identify the router that owns writes. Define which actions commit a new destination and which refine the current entry. Initialize the landing entry when needed. Restore URL, focus and scroll on traversal through the router without creating another entry or racing native restoration.

## Evidence

Open a deep link, edit a filter repeatedly, commit a destination and traverse both ways. Confirm reload works from URL alone and Back exits in the expected number of steps.



## Routing boundary

“Prevent an old search response overwriting a newer query” belongs to `frontend-state-management`. Use that specialist only when this separate outcome is requested.

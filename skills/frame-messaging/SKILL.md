---
name: frame-messaging
description: "Constrain iframe message origins and event schemas. Use when the decision depends on expected origins, frame handles and message types."
---

# Frame Messaging

Constrain iframe message origins and event schemas. Start from the project’s expected origins, frame handles and message types. Check the installed version against its [reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) when behavior depends on the platform.

Document both directions and frame lifecycle. Set a specific target origin, check received origin and source window, validate message shape and correlate responses with outstanding requests. Invalidate pending operations on navigation. Keep privileged decisions on the server. Obtain approval for trust boundary changes.

## Evidence

Use synthetic frames to compare valid events, wrong source, wrong origin, malformed content and stale replies. Confirm only the current expected sender affects state.



## Routing boundary

“Diagnose a browser fetch preflight for the editor API” belongs to `cors-policy`. Use that specialist only when this separate outcome is requested.

---
name: edge-runtime
description: "Adapt web handlers to edge isolate constraints. Use when the decision depends on runtime compatibility flags, bindings and request lifetime."
---

# Edge Runtime

Adapt web handlers to edge isolate constraints. Start from the project’s runtime compatibility flags, bindings and request lifetime. Check the installed version against its [reference](https://developers.cloudflare.com/workers/runtime-apis/context/) when behavior depends on the platform.

Check provider support for imports, streams, storage and limits before replacing libraries. Keep request identity out of module globals. Stream large bodies with cancellation. Use the provider lifetime extension for bounded optional work and durable delivery for essential effects.

## Evidence

Run the provider compatible local harness with reused isolates, interrupted streams and missing bindings. Verify no state crosses callers and distinguish local emulation from hosted limits.



## Routing boundary

“Design durable retry scheduling and dead letter handling for committed events” belongs to `background-jobs-queues`. Use that specialist only when this separate outcome is requested.

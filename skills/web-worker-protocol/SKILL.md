---
name: web-worker-protocol
description: "Move browser computation into cancellable worker jobs. Use when the decision depends on task payload sizes, message schema and ownership rules."
---

# Web Worker Protocol

Move browser computation into cancellable worker jobs. Start from the project’s task payload sizes, message schema and ownership rules. Check the installed version against its [reference](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers) when behavior depends on the platform.

Measure transfer and computation separately. Version messages with job IDs and terminal outcomes. Transfer buffers only if the sender can relinquish them. For long synchronous work use cooperative yields or terminate a dedicated worker. Ignore late messages for superseded jobs.

## Evidence

Cancel a large job, start another and deliver the first response last. Verify current output, detached buffer handling, error recovery and cleanup on navigation.



## Routing boundary

“Profile initial script cost without changing execution boundaries” belongs to `frontend-performance`. Use that specialist only when this separate outcome is requested.

---
name: go-request-cancellation
description: "Propagate Go HTTP cancellation into downstream work. Use when the decision depends on request context, goroutine graph and blocking calls."
---

# Go Request Cancellation

Propagate Go HTTP cancellation into downstream work. Start from the project’s request context, goroutine graph and blocking calls. Check the installed version against its [reference](https://go.dev/doc/database/cancel-operations) when behavior depends on the platform.

Carry the request context to database and HTTP calls. Derive bounded child deadlines and release timers. Ensure channel sends and receives can observe cancellation. Join request owned goroutines before returning and distinguish caller cancellation from dependency timeout in reporting.

## Evidence

Cancel a synthetic request while a fake dependency blocks. Confirm workers exit, resources close and normal requests still finish. Check driver support before claiming remote work stopped.



## Routing boundary

“Correlate traces across services to locate an unknown latency source” belongs to `observability-debugging`. Use that specialist only when this separate outcome is requested.

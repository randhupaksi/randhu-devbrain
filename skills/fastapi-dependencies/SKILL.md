---
name: fastapi-dependencies
description: "Manage FastAPI yield dependencies and resource disposal. Use when the decision depends on installed FastAPI version, dependency graph and response type."
---

# FastAPI Dependency Lifetime

Manage FastAPI yield dependencies and resource disposal. Start from the project’s installed FastAPI version, dependency graph and response type. Check the installed version against its [reference](https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/) when behavior depends on the platform.

Trace acquisition, yield, response iteration and finalization. Confirm cleanup timing in the installed release and selected scope. Use finally for disposal and propagate errors. A streaming iterator that needs the resource must retain ownership until completion. Give background work an independent resource.

## Evidence

Consume a delayed stream, abort it and exercise handler failure. Check disposal exactly once and ensure later tasks do not reuse closed sessions.



## Routing boundary

“Define the public event fields and compatibility rules for a stream” belongs to `api-contracts`. Use that specialist only when this separate outcome is requested.

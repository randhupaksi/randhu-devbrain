---
name: express-error-flow
description: "Repair Express middleware and async error propagation. Use when the decision depends on express version, middleware order and response writes."
---

# Express Error Flow

Repair Express middleware and async error propagation. Start from the project’s express version, middleware order and response writes. Check the installed version against its [reference](https://expressjs.com/en/guide/error-handling.html) when behavior depends on the platform.

Trace each request until it ends or delegates. Check the installed major for rejected promise handling. Forward callback errors explicitly and install four argument error middleware after routes. If headers already went out, delegate to the established error path. Return after sending or forwarding.

## Evidence

Exercise a rejected handler, callback failure and partial stream. Count completed responses and error handler entries. Preserve the public error envelope and keep private details out.



## Routing boundary

“Specify a new public validation error envelope for two clients” belongs to `api-contracts`. Use that specialist only when this separate outcome is requested.

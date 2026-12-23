---
name: cors-policy
description: "Resolve credentialed CORS and preflight behavior. Use when the decision depends on browser origin, credentials mode and response headers."
---

# CORS Policy

Resolve credentialed CORS and preflight behavior. Start from the project’s browser origin, credentials mode and response headers. Check the installed version against its [reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) when behavior depends on the platform.

Compare scheme, host and port against the approved allowlist. Trace OPTIONS and actual responses separately including errors. For credentialed reads use an explicit permitted origin and credentials support. Vary caches on Origin when responses differ. Keep authentication and server authorization independent. Seek authorization before expanding trust.

## Evidence

Compare approved and unapproved synthetic origins, requested methods and headers. Check the actual browser response as well as preflight. Preserve denied access even if a nonbrowser client can read transport headers.



## Routing boundary

“Define which authenticated roles may read the account resource” belongs to `auth-security`. Use that specialist only when this separate outcome is requested.

---
name: content-security-policy
description: "Plan CSP enforcement for browser resource loading. Use when the decision depends on response headers, rendered tags and resource inventory."
---

# Content Security Policy

Plan CSP enforcement for browser resource loading. Start from the project’s response headers, rendered tags and resource inventory. Check the installed version against its [reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) when behavior depends on the platform.

Map script, style, frame and connection sources to directives and fallback behavior. Compare policies applied by every layer. Prefer supported hashes for fixed scripts or unpredictable per response nonces coordinated with rendering and cache policy. Stage proposed changes in report only mode before authorized enforcement.

## Evidence

Use synthetic pages with permitted and disallowed resources. Inspect delivered headers and console results. Check nonce consistency within a response and freshness across responses. Redact report URLs and preserve existing protections.



## Routing boundary

“Define permitted browser origins for reading a credentialed API” belongs to `cors-policy`. Use that specialist only when this separate outcome is requested.

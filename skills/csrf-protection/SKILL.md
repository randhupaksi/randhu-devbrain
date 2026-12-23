---
name: csrf-protection
description: "Protect cookie authenticated state changes from CSRF. Use when the decision depends on mutation routes, credential transport and framework middleware."
---

# CSRF Protection

Protect cookie authenticated state changes from CSRF. Start from the project’s mutation routes, credential transport and framework middleware. Check the installed version against its [reference](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) when behavior depends on the platform.

Inventory unsafe methods and eliminate state changes from safe methods in the proposed design. Prefer established framework protection, binding validation to session context. Check how forms and scripted requests transport tokens without URLs or logs. Treat SameSite and origin checks as additional controls. Obtain approval before changing enforcement.

## Evidence

Use local synthetic sessions for valid, absent and mismatched tokens. Confirm rejected requests have no side effects and legitimate form recovery works after renewal.



## Routing boundary

“Define field errors and focus recovery after a failed settings submission” belongs to `forms-validation`. Use that specialist only when this separate outcome is requested.

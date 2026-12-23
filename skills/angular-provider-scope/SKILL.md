---
name: angular-provider-scope
description: "Resolve Angular injector hierarchy and service lifetimes. Use when the decision depends on provider tokens, component tree and route injectors."
---

# Angular Provider Scope

Resolve Angular injector hierarchy and service lifetimes. Start from the project’s provider tokens, component tree and route injectors. Check the installed version against its [reference](https://angular.dev/guide/di/hierarchical-dependency-injection) when behavior depends on the platform.

Trace the token upward from each consumer through element and environment injectors. Mark shadowing registrations and creation boundaries. Place shared mutable state at the narrowest common owner. Keep per editor state local and release subscriptions on destruction.

## Evidence

Compare instance identity for siblings and separate editors. Remove and recreate the parent and check reset behavior against the intended lifetime.



## Routing boundary

“Define validation and submit recovery for the draft form” belongs to `forms-validation`. Use that specialist only when this separate outcome is requested.

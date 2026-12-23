---
name: react-effects
description: "Repair React effect setup, cleanup and dependency lifetimes. Use when the decision depends on component identity, reactive reads and resource handles."
---

# React Effects

Repair React effect setup, cleanup and dependency lifetimes. Start from the project’s component identity, reactive reads and resource handles. Check the installed version against its [reference](https://react.dev/learn/synchronizing-with-effects) when behavior depends on the platform.

Trace each external subscription to the render values it captures. Split unrelated lifetimes. Derive display values in render and keep user actions in handlers. Pair every acquisition with cleanup of that exact handle. Include reactive dependencies and remove unstable object creation from the dependency path before memoizing.

## Evidence

Count live handles through setup, cleanup, setup, a key change and unmount. Expect one per mounted owner and zero after disposal. Keep development checks enabled.



## Routing boundary

“Design client query invalidation after a room rename” belongs to `frontend-state-management`. Use that specialist only when this separate outcome is requested.

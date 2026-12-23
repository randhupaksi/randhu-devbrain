---
name: vue-reactivity
description: "Restore Vue reactive tracking across composable boundaries. Use when the decision depends on reactive source, destructuring sites and watcher reads."
---

# Vue Reactivity

Restore Vue reactive tracking across composable boundaries. Start from the project’s reactive source, destructuring sites and watcher reads. Check the installed version against its [reference](https://vuejs.org/guide/essentials/reactivity-fundamentals.html) when behavior depends on the platform.

Follow proxy access from producer to consumer. Distinguish ordinary object destructuring from compiler transforms supported by the installed Vue version. Return a ref or getter for a replaceable property and use computed for derived state. Stop watchers created outside managed component lifetime.

## Evidence

Change the property through the original proxy, replace its value and dispose the consumer. Check both displayed values and watcher counts without forced remounts.



## Routing boundary

“Design hover and pressed feedback for the badge button” belongs to `ui-interaction-design`. Use that specialist only when this separate outcome is requested.

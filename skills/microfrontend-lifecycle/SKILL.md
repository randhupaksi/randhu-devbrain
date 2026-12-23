---
name: microfrontend-lifecycle
description: "Coordinate independent frontend mounts and teardown. Use when the decision depends on shell route contract, remote versions and resource ownership."
---

# Microfrontend Lifecycle

Coordinate independent frontend mounts and teardown. Start from the project’s shell route contract, remote versions and resource ownership. Check the installed version against its [reference](https://single-spa.js.org/docs/building-applications/) when behavior depends on the platform.

Map shell versus remote responsibilities for routing, shared libraries, styles and globals. Match mount and unmount operations even after partial failure. Isolate a missing or incompatible remote behind a scoped fallback. Version cross app events and retain a compatible rollout path.

## Evidence

Navigate repeatedly between remotes and simulate one load failure. Count roots and listeners, check shell navigation and exercise a previous compatible remote.



## Routing boundary

“Determine which workspace packages rebuild after a shared library changes” belongs to `monorepo-build-graph`. Use that specialist only when this separate outcome is requested.

---
name: monorepo-build-graph
description: "Repair workspace task order and cache inputs. Use when the decision depends on workspace dependencies, task outputs and environment inputs."
---

# Monorepo Build Graph

Repair workspace task order and cache inputs. Start from the project’s workspace dependencies, task outputs and environment inputs. Check the installed version against its [reference](https://turborepo.com/docs/crafting-your-repository/configuring-tasks) when behavior depends on the platform.

Trace actual package imports and generated artifacts to producer tasks. Distinguish dependency builds from same package prerequisites. Include relevant config, lockfile and output affecting variables in cache inputs without recording secrets. Declare restored outputs explicitly and isolate nondeterministic work.

## Evidence

Compare cold and warm builds. Change a transitive source and an unrelated package separately. Confirm dependent misses, unrelated hits and complete artifact restoration in a clean directory.



## Routing boundary

“Design artifact promotion and rollback across staging and production” belongs to `ci-cd-release-engineering`. Use that specialist only when this separate outcome is requested.

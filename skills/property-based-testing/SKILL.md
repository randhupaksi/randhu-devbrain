---
name: property-based-testing
description: "Generate invariant checks and shrink failing inputs. Use when the decision depends on domain laws, input constraints and test runner."
---

# Property Based Testing

Generate invariant checks and shrink failing inputs. Start from the project’s domain laws, input constraints and test runner. Check the installed version against its [reference](https://fast-check.dev/docs/core-blocks/properties/) when behavior depends on the platform.

Express an invariant independently of the implementation. Build generators that preserve relationships during shrinking and deliberately include edge distributions. Bound sequence length and isolate mutable state between runs. Compare against a simple reference model when round trips could hide symmetric faults.

## Evidence

Capture seed, shrink path, tool version and minimal failing example. Replay that example in isolation and preserve a focused regression. Check for vacuous properties caused by excessive filtering.



## Routing boundary

“Choose the appropriate mix of unit and integration coverage for a cart” belongs to `testing-strategy`. Use that specialist only when this separate outcome is requested.

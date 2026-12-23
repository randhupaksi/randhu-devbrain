---
name: component-interaction-tests
description: "Test mounted components through user interactions. Use when the decision depends on component props, accessible names and emitted events."
---

# Component Interaction Tests

Test mounted components through user interactions. Start from the project’s component props, accessible names and emitted events. Check the installed version against its [reference](https://testing-library.com/docs/queries/about/) when behavior depends on the platform.

Mount with realistic providers at the smallest public boundary. Drive interactions through roles and names. Await visible transitions and control pending operations with deferred responses. Assert public events and focus movement. Use a real browser when layout or native behavior matters.

## Evidence

Exercise keyboard activation, repeated input while pending and recovery after rejection. Ensure the test fails on duplicate emission, cleans up between cases and avoids sleeps or private state assertions.



## Routing boundary

“Exercise the full browser journey from login through persisted checkout” belongs to `browser-e2e-testing`. Use that specialist only when this separate outcome is requested.

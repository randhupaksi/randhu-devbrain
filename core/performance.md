# Performance Principles

Performance includes technical metrics and perceived experience. Input delay, slow buttons, heavy sidebars or modals, stalled navigation, lagging tables, choppy animation, loading without feedback, and a frozen UI are real problems even if a feature eventually works.

Trace the user journey through the browser, network, API/application, database, and dependencies when the requested scope crosses layers. A user-selected scope remains authoritative: frontend only, API/backend only, one end-to-end journey, or a broader application audit. Whole-application scope calls for evidence-based prioritization, not blanket changes.

## Evidence before optimization

Find the symptom and its cause before changing structure. Use evidence such as a profiler, network activity, render behavior, bundle analysis, console output, timings, or reproducible observations. Do not claim an improvement without validation.

## Proportionate tools

- Use memoization when a measured computation or identity causes unnecessary rendering.
- Use lazy loading or dynamic imports for heavy features or libraries that are not needed at initial load.
- Cache reusable data with safe invalidation.
- Use virtualization, pagination, or batching when the data volume warrants it.

Do not add optimization primitives just to make code look optimized. Preserve maintainability and correctness.

Optimizations affecting fetch architecture, global state, shared components, or many files require impact analysis and a validation plan. When requested and within the high-risk boundary, implement them without extra approval.

Preserve the current visual hierarchy and design system by default. Preserve API schema and field meaning, result and ordering semantics, authorization/tenant filters, error behavior, data freshness, and externally visible side effects. Internal implementation can change when equivalent behavior is verified. Treat file length as a maintainability signal, not proof of runtime cost; use `architecture-refactor` for a separate structural outcome.

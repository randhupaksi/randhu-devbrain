---
name: fullstack-performance-optimization
description: Diagnose and improve runtime performance at a user-selected frontend, API/backend, or cross-layer scope using comparable evidence. Use for API/backend or major end-to-end optimization; a narrow frontend-only task usually routes to frontend-performance.
metadata:
  short-description: Optimize application performance across selected layers
---

# Full-Stack Performance Optimization

Improve runtime and perceived performance at the scope the user requests. The skill name describes available coverage; it does not expand a frontend-only or endpoint-only task into a whole-application audit.

## Choose the requested scope

- **Frontend only:** work on the named route, component, asset, interaction, or browser journey. For a narrow browser-layer outcome, `frontend-performance` remains the specialized owner.
- **API/backend only:** trace the named operation through application code and its dependencies. This skill owns API/server performance when query design is not the separate primary outcome.
- **One cross-layer journey:** follow the actual user path through browser, network, API, database, and external services as far as evidence requires.
- **Whole application:** inventory the requested surfaces, establish comparable evidence, and rank the largest user-impacting bottlenecks before implementation. Do not apply the same optimization everywhere.

Read-only audit and plan requests stay read-only. For an implementation request, proceed with scoped, reversible changes when the cause and impact are clear. Keep high-risk boundaries such as production operations, destructive data work, secrets, deployment, and breaking contracts under their existing authorization rules.

## Preserve product and data behavior

- Keep the existing visual hierarchy, design direction, component language, layout, and interactions unchanged by default. If a visible UI change is necessary for a material performance gain, use the active design system and explain the trade-off. Preserve accessibility, responsive behavior, and reduced-motion support.
- Preserve API schemas, field meaning, status and error behavior, ordering, pagination, authorization and tenant predicates, data freshness, transaction boundaries, idempotency, and externally visible side effects. Internal processing may change only when the same business result and observable contract remain intact.
- Do not alter business records, drop or approximate data, weaken validation or authorization, or perform destructive migrations as an optimization. If a material gain appears to require a contract or data-semantic change, present the impact and wait for specific authorization.
- Never copy real client records into logs, benchmarks, screenshots, or fixtures. Use generated or properly anonymized data. Do not run unbounded or intrusive performance tests against production systems.

## Investigate before optimizing

1. Identify the affected user outcome, reported symptom, requested layer, and acceptable constraints. Do not infer that “make it lighter” permits a redesign, contract change, data rewrite, or unrelated cleanup.
2. Establish a reproducible baseline or label what is missing. Record the conditions that affect comparison, such as build mode, device/CPU, browser, network, dataset size and shape, concurrency, cache state, and dependency versions.
3. Trace the dominant cost through only the relevant layers. Distinguish bundle and asset transfer, browser work, duplicate requests, API queueing, application CPU/allocations, serialization, database time, network round trips, and external-service latency. Use profiles, traces, plans, build output, or timings that can support the diagnosis.
4. Rank candidate changes by user impact, evidence strength, regression risk, and implementation cost. Choose the smallest coherent change that addresses the measured cost. Do not add memoization, caching, batching, lazy loading, virtualization, or concurrency just because the technique is available.

For a database bottleneck, hand off a distinct query/plan optimization to `database-query-optimization` with redacted query shape, representative cardinality, result invariants, and timing evidence. Use `observability-debugging` when missing telemetry is a distinct blocker. Use `server-caching` for a separate cache-key, freshness, or invalidation design. Use `architecture-refactor` for a distinct structural extraction; file length alone is not evidence of runtime cost.

## Implement and verify

Preserve the project's architecture and dependencies. Check affected consumers before changing a shared path. Keep a pure refactor separate from a performance claim: structural clarity can be valuable, but it does not prove that an application runs faster.

Repeat the relevant measurement under comparable conditions. Check the behavior invariants alongside performance: visible UI and interaction where applicable, API contract, authorization/data scope, result correctness, and relevant error/loading states. Use synthetic fixtures for client-data paths. If comparable measurement is unavailable, report the change without claiming a quantified improvement.

For broad work, report results by user journey or bottleneck: baseline, evidence, change, after-measurement, behavior checks, and limitations. Separate measured runtime/resource gains from maintainability benefits and unverified hypotheses. Do not claim full coverage if any requested route, endpoint, workload, or layer was not examined.

Input: User-selected frontend, API/backend, cross-layer journey, or whole-application scope; available baseline and product/data invariants.
Output: Scoped implementation or read-only bottleneck map with evidence, preserved contracts, comparable results when available, and explicit limits.

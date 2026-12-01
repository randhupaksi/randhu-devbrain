---
name: change-impact-analysis
description: Produce a read-only, evidence-linked map of downstream consumers, contracts, data, UI states, tests, and docs affected by a proposed cross-layer change. Domain skills retain their contract and implementation decisions.
metadata:
  short-description: Trace cross-layer change impact
---

# Change Impact Analysis

Use when the user requests an impact map or a substantial change crosses shared components, API contracts, persistence, authorization, events, caching, or multiple product surfaces. A routine single-file fix does not need a separate impact map. `architecture-refactor` owns structural implementation; `api-contracts` owns API semantics; domain skills retain their specialized decisions.

## Trace from the requested change

1. Confirm the proposed change, repository root, applicable instructions, and current staged/unstaged state. Treat the latest request as scope and preserve existing work.
2. Identify the source contract and its owner from project instructions, types, routes, schemas, tests, or maintained docs. Do not infer a consumer from a filename alone.
3. Follow concrete references outward to affected callers and states. Depending on evidence, trace UI routes/components, API producers and consumers, database fields/constraints/migrations, auth/tenant checks, events/jobs, cache invalidation, tests, and docs.
4. For every proposed edge, cite the source path and label it **confirmed**, **likely**, or **unverified**. Include negative/recovery behavior and compatibility/version boundaries where they are affected.
5. Separate direct impact from adjacent work. Flag unresolved product, API, data, authorization, rollout, or recovery decisions; keep high-risk actions read-only unless separately authorized.

## Deliver the impact map

Use a compact table with change surface, source evidence, affected consumers/contracts, consequence or invariant, validation evidence needed, and owner. End with:

- the smallest safe implementation slice;
- decisions that block implementation versus items that can remain follow-up work;
- conditional handoffs to `api-contracts`, `database-engineering`, `auth-security`, `design-system-architect`, `testing-strategy`, or the relevant implementation owner.

Do not edit code, schemas, permissions, or project docs as part of a read-only map. Do not turn possible edges into confirmed impact or prescribe a migration/deployment without evidence. When the user asks to implement the accepted change, pass the map, evidence paths, invariants, open decisions, and validation needs to the owning skills.

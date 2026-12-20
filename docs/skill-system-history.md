# DevBrain Skill-System History

This document preserves dated evidence from the 24- and 30-skill expansion snapshots. Counts, versions, and observations below are historical. Current inventory and maintenance guidance live in the [skill-system guide](skill-system.md), the manifest, the catalog, and the evaluation suite.

## 24-skill snapshot — 2026-11-10

Source, manifest, catalog, and installer checks reported 281 contracts across 24 skills. Five intentional relationship defects were rejected, 22 content-regression assertions passed, simulated installation passed 69 assertions, and repository validation reported 3,499 checks.

Three synthetic read-only tasks covered code review of a zero-quantity regression, durable recovery after a provider effect, and conditional evidence for a cross-tenant invoice concern. Native samples used Codex CLI 0.167.0 and Claude Code 2.1.319. Thirty initial responses covered 15 additions across the two hosts, with focused follow-ups and final API, backend, database, and security checks bringing the reported response count to 56. Backend model identities were not independently verified.

The samples exercised explicit invocation and selected-skill reasoning. They did not establish automatic routing, project implementation, behavior across all suite cases, or behavior of every earlier skill. No matched before/after control or blind quality benchmark was run.

| Observed issue | Recorded instruction adjustment and result |
|---|---|
| Enqueue-first was suggested as a transactional alternative | Require durable outbox evidence and distinguish HTTP retry identity from consumer delivery identity |
| Cursor mode depended only on token presence | Check first-page capability independently and keep cache separation explicit |
| DDL safety or uniqueness was overstated | Require engine evidence, coordinated writers or durable reservation, and integrity-aware rollback. A Claude sample still implied nonblocking index creation without engine evidence |
| Security risk was called confirmed while controls were unknown | Keep the finding conditional until source and egress enforcement are inspected |
| Browser checks used arbitrary delays or required a transient loader | Use supplied tests and enabled readiness signals |
| Review severity exceeded supplied evidence | Tie consequences to reachable code and qualify unseen branches |
| Privileged CI triggers were treated as sufficient trust | Check revision, scripts, cache, and artifact provenance |

The resulting samples were mixed and limited. They preserved useful checks for zero-valued inputs, idempotency, query ownership, queue recovery, and the distinction between queue wait and worker execution time. They support no general improvement percentage or universal host-parity claim.

## Six-skill extension — 2026-11-10

The extension added realtime-systems, server-caching, internationalization-localization, technical-seo, dependency-upgrades, and developer-environment. Cases 102–113 added six positive and six boundary tasks, bringing that snapshot to 30 skills and 113 scenarios. It also reinforced six relevant existing skills, for 21 new owners and nine strengthened owners in the 30-skill system.

Recorded checks for that snapshot were 3,775 repository checks, 371 skill-system contracts, five rejected validator regressions, 22 content-regression assertions, and 81 simulated installer assertions. These results apply to the 30-skill snapshot only.

Twelve read-only native responses covered the six positive tasks on Codex CLI 0.167.0 and Claude Code 2.1.319. They surfaced replay expiry and snapshot races, tenant-scoped cache keys, currency versus display locale, robots directives versus authorization, unsupported peer dependencies, and preservation of unknown local resources.

Two additional localization responses followed instructions to preserve amount-scale, rounding, and locale uncertainty. They still used illustrative assumptions that required project confirmation. The samples did not establish production behavior, automatic discovery, repeated consistency, or a general model-quality gain.

Raw evaluation material remained in the ignored local workspace and is not included in this repository. The release evidence above is the sanitized historical summary.

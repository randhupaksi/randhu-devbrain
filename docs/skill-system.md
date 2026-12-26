# DevBrain Skill System

The stable DevBrain 4.0.0 release packages 100 skills. The current source has 101 catalog records, including `web-project-quality-upgrade` for broad, evidence-backed implementation across connected web repositories. The [web portfolio](v4.0-web.md) maps the 51 release additions to nine families. Every current record has positive and neighboring boundary requests. The [task map](../runtime/task-map.md) remains the entry point for selective loading.

For a plain-language walkthrough, see [Use DevBrain](user-guide.md). For the evidence behind routing coverage and host behavior, see [effectiveness and evidence](effectiveness-and-evidence.md).

## Ownership and collaboration

The [catalog](../skills/catalog.yaml) is the maintenance owner of each skill's responsibility, input/output artifact and conditional collaborators. [Task routing](../runtime/task-map.md) selects an owner; [skill selection](../runtime/skill-selection.md) resolves mixed outcomes. The baseline remains the sole startup module. A skill remains usable when installed alone: collaborator names are optional suggestions, not imports or required tools.

| Area | Skills |
|---|---|
| Interface, interaction, form writing, and voice | enterprise-ui-ux, creative-ui-ux, marketing-portfolio-ui-ux, ui-interaction-design, ui-interaction-sweep, form-placeholder-writing, design-system-architect, accessibility-audit, humanize |
| Application implementation | architecture-refactor, backend-feature-engineering, frontend-state-management, forms-validation, realtime-systems |
| Contracts and data | api-contracts, database-engineering, database-query-optimization, server-caching |
| Trust boundaries | auth-security, application-security-review |
| External and asynchronous work | external-service-integrations, background-jobs-queues, file-storage-uploads |
| Requirements and feature delivery | technical-research, product-discovery, frontend-feature-engineering, ai-application-engineering |
| Performance and diagnosis | frontend-performance, fullstack-performance-optimization, database-query-optimization, observability-debugging |
| Production change review | production-change-review |
| Evidence and delivery | testing-strategy, browser-e2e-testing, code-review, ci-cd-release-engineering, project-documentation |
| Localization and public discovery | internationalization-localization, technical-seo |
| Hosted runtime and reliability | cloud-infrastructure-engineering, reliability-engineering |
| Toolchain and local readiness | dependency-upgrades, developer-environment |
| Git workflow | git-command-listing for balanced small-change batching and substantial-feature commits |
| Agent engineering | mcp-server-engineering, agent-evaluation-engineering |
| Web specialties | See the [nine families and 51 routing boundaries](v4.0-web.md) |
| Context lifecycle | devbrain-reload, devbrain-full-reload |
| Project understanding and change evidence | project-readiness-audit, change-impact-analysis |
| Broad project quality implementation | web-project-quality-upgrade |

Choose the owner by the requested result. For a backend use case, an accepted contract and database invariants are inputs to implementation. A distinct contract-design decision can go to api-contracts; a schema change can go to database-engineering. A durable post-commit event can then become the worker's input. These are responsibility boundaries, not a mandatory sequence or permission to expand the task.

For a narrow browser-only bottleneck, `frontend-performance` owns the measurement and fix. Use `fullstack-performance-optimization` for an API/backend target or a journey that needs evidence across layers; a measured query bottleneck can go to `database-query-optimization`. Ordinary debugging does not automatically load `observability-debugging`. Similarly, code-review reports supported findings without automatically invoking every security/testing skill or editing the reviewed code.

## How skill selection works

The agent identifies the requested deliverable and scope, then uses the task map to choose a skill without waiting for the user to invoke it by name. Micro/minor generic questions and mechanical edits usually need no specialist. A bounded light-to-medium task with a clear skill owner should proactively load that skill; medium and larger tasks should consult the map before analysis or implementation. Select one primary owner, then add another only for a distinct subtask. The agent loads references only when they answer an active question and reuses skills already active for the same outcome.

Skill discovery depends on the host and its exposed metadata. Codex CLI 0.176.0 and later omit skill descriptions from the default initial list, so task-map routes and names are an explicit fallback. The optional `features.omit_skill_descriptions = false` setting restores description visibility and requires a session restart. DevBrain does not change this user setting automatically. See [Codex adapter notes](../adapters/codex/README.md) and the [CLI host matrix](../evaluation/cli-host-matrix.yaml).

The routing policy is shared, but availability is not synchronized merely because one device's repository changed. Each Codex or Claude installation must load a compatible DevBrain baseline, task map, and relevant skill files; use a fresh host session after installing or updating them. The policy improves selection cues but cannot guarantee identical native behavior across host versions or devices. Record actual host behavior separately from source and installer checks.

This keeps the 101-skill current inventory usable without adding all 101 instructions to every session. The reload skills have separate activation boundaries: `devbrain-reload` refreshes the baseline and selected task guidance, while `devbrain-full-reload` fully loads all DevBrain guidance relevant to the stated task. It leaves unrelated source material unloaded. A request to read or audit the entire DevBrain corpus is a separate evaluation task.

For genuinely mixed work, the selected skill's conditional handoffs describe artifacts to share. A useful handoff includes accepted facts, relevant source locations, constraints that must survive, open decisions, the artifact produced, and verification actually performed. The receiving skill owns its distinct result. Skill names do not grant permission, trigger external operations, or require a fixed sequence.

| Example request | Primary owner | Add another owner when... |
|---|---|---|
| Change dashboard hierarchy while preserving behavior | `enterprise-ui-ux` | A distinct state/cache defect or shared token contract needs work |
| Refine feedback for one named button | `ui-interaction-design` | A distinct shared component contract needs work |
| Audit interaction states for every control on a page | `ui-interaction-sweep` | A distinct art-direction or operational workflow outcome needs another owner |
| Write specific placeholders for the target fields in a form | `form-placeholder-writing` | Validation behavior or a broad voice pass is a separate outcome |
| Optimize an API/backend path or a measured journey across layers | `fullstack-performance-optimization` | A narrow browser-only bottleneck or measured query needs its specialist owner |
| Implement an API use case with an accepted contract | `backend-feature-engineering` | Wire compatibility is unresolved, persistence invariants change, or durable external work is required |
| Diagnose a confirmed cross-service outage | `observability-debugging` | A separate service target, capacity, or recovery design is requested |
| Review a proposed hosted database rename | `cloud-infrastructure-engineering` | A user-journey target or recovery objective also needs to be defined |
| Assess a candidate external CLI | `technical-research` with the supply chain guide | A selected package then needs a compatibility transition |
| Review a local change before production and assess its data impact | `production-change-review` | A separate broad impact map, migration design, or pipeline/rollout implementation is requested |

The [skill selection guide](../runtime/skill-selection.md) links detailed runtime ownership boundaries. The catalog is for maintenance. This table gives orientation examples and does not override project evidence. Context recovery has two distinct owners: ordinary reload is selective, while a requested full reload completes the task-relevant DevBrain guidance. Neither restores prior chat history. See the [3.8 reload guide](v3.8-context-reload.md) for the historical full-corpus definition used at that release.

## Strengthening the original nine

Each existing skill retains its established references and purpose. Its collaboration section now states a concrete input, output, optional handoff, and a failure check particular to its domain: selection semantics for product UI; authentic claims and CTA outcomes for marketing; theme/consumer compatibility for design systems; side-effect timing during refactors; comparable performance measurements; async focus/announcements; deterministic concurrency tests; proposed-versus-current documentation; and localization structure versus translatable copy.

Shared experience quality remains in `core/ui-ux-principles.md`; state-to-feedback decisions live in `core/ui-interaction-intelligence.md`; task-ranked hierarchy, direction, and critique live in `core/ui-design-intelligence.md`. Composition/style vocabulary and product-context lenses load only when relevant. Chart and platform decisions route to their dedicated modules. The interaction specialists choose by scope and do not replace the existing visual-direction, operational, marketing, design-system, or accessibility owners.

Project instructions and active user intent still determine the stack, product semantics, and authorization. Skills use established tooling and explain unavailable checks. Reviews stay read-only; implementation requests proceed within their existing scope. Preparing a migration or pipeline does not authorize running it against a real environment.

## Packaging and evaluation

The installer reads all 101 managed skill IDs directly from the manifest in the current source. Simulated-home installer checks cover source/Codex/Claude payload parity, updates, idempotency, and preservation of user instructions. Real host updates require an explicit user request. Scenario contracts describe expected behavior and do not count as observed model results.

### Add or change a skill

1. Confirm a recurring outcome has a distinct owner and is not already covered by a skill, core module, workflow, or safety guide.
2. Define its activation description, responsibility, required inputs, reviewable output, and nearest boundary cases before writing its instructions.
3. Keep the entrypoint self-contained and portable. Put substantial conditional procedures in a reference linked from the skill. Avoid dependencies on repository-relative files at runtime.
4. Connect the owner to `skills/catalog.yaml` and its route page under `runtime/routes/`. Update the routing index when a new page is needed. Add an ownership boundary when it helps resolve a recurring routing choice.
5. Update the manifest and host metadata. Installer tests check the installed trees against source directories. Keep the session baseline focused; a new specialist does not automatically belong in `always_load`.
6. Add positive and boundary evaluation cases with synthetic evidence. Check that an adjacent skill owns the boundary prompt and that unrelated tasks do not activate this skill.
7. Update the current documentation index, ownership map and release evidence. Run repository, skill-system and simulated installer checks, then record native behavior separately when observed.

## Validation and historical evidence

The structural suite verifies owner metadata, route and package parity, handoff targets, and scenario links. It does not grade the quality of a model's decisions. Native comparisons need fresh sessions, matched inputs, host and model settings where observable, and reviewer evidence.

Run `node evaluation/test-skill-system.cjs` with the documented YAML prerequisite for source, manifest, installer, catalog, and relationship consistency. Choose additional checks from the change-to-validation matrix in [the evaluation guide](../evaluation/README.md). These checks do not run a model.

The earlier 24- and 30-skill evaluations are preserved in the dated [skill-system history](skill-system-history.md). Their counts and host observations describe those snapshots, not current coverage or behavior.

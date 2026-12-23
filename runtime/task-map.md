# Selective Task Map

Paths are relative to the DevBrain root. Use this map proactively; users do not need to invoke a skill by name. A micro/minor generic question or mechanical edit usually needs no specialist, while a bounded light-to-medium task with a clear skill-owned outcome should load its primary skill. For medium or larger tasks, consult the map before analysis or implementation. Judge scope by decisions, uncertainty, affected surfaces/contracts, dependencies, and verification burden, not prompt length or file count. Read only relevant rows and files; this is not a required checklist. Reuse modules already active. Workflows describe steps; core describes rationale and decision frameworks. Choose one primary skill by outcome; add another only for a genuinely different subtask. Respect explicit skill requests and explicit requests to skip optional skill loading.

| Task / need | Modules to select | Primary skill when relevant |
|---|---|---|
| Read-only readiness map for an unfamiliar project before substantial work | `skills/project-readiness-audit/SKILL.md`; `workflows/project-discovery.md` | `project-readiness-audit` |
| Unfamiliar project or unclear task boundaries | `workflows/project-discovery.md` | Match the outcome only if needed |
| Read-only downstream impact map for a cross-layer change | `skills/change-impact-analysis/SKILL.md`; `workflows/impact-to-evidence.md` when acceptance/evidence is in scope | `change-impact-analysis` |
| Plan a substantial cross-layer implementation from impact to observed acceptance evidence | `workflows/impact-to-evidence.md`; select only needed stage owners | Match the requested outcome; no extra skill for the shared ledger |
| Create, update, or organize project Markdown documentation | Select relevant references from the skill; use `workflows/project-context-setup.md` and `project-templates/README.md` only for instruction/context files | `project-documentation`; an audit or discussion stays read-only |
| Material context disagreement or staleness affecting the active decision | `workflows/context-reconciliation.md` | Match the outcome only if needed |
| Requested handoff or substantial interrupted task with missing context | `workflows/session-continuity.md` | Match the resumed outcome only if needed |
| Reload DevBrain guidance after context loss, selectively | `skills/devbrain-reload/SKILL.md` | `devbrain-reload` |
| Explicitly read all current DevBrain source and report coverage | `skills/devbrain-full-reload/SKILL.md` | `devbrain-full-reload` |
| Codex/Claude CLI setup, loader discovery, session modes, or host compatibility | `workflows/cli-compatibility.md` | None; use the host-specific matrix for maintenance evaluation |
| State feedback for one or a few named UI controls | `core/ui-ux-principles.md`, `core/ui-interaction-intelligence.md`, relevant project UI/token context | `ui-interaction-design` |
| Interaction consistency audit or implementation across a whole screen or defined surface family | `core/ui-ux-principles.md`, `core/ui-interaction-intelligence.md`, relevant project UI/token context | `ui-interaction-sweep` |
| Bug diagnosis or correction | `workflows/debugging.md` | No extra skill for routine debugging |
| Substantial task completion/coverage review | `workflows/definition-of-done.md`, `workflows/verification-reporting.md` | None unless a specialized subtask requires it |
| Explicit or substantial humanization, voice matching, prose or UI copy editing | `core/ai-collaboration.md`; select only relevant skill references | `humanize`; ordinary responses and routine UI text use baseline defaults |
| Deeper identity/requirement interpretation | `core/developer-profile.md`, `core/ai-collaboration.md` | None needed |
| Engineering, abstraction, maintainability | `core/engineering-principles.md` | Not needed for small cleanup |
| Distinctive visual art direction or expressive composition on any UI surface | `core/ui-ux-principles.md`, `core/ui-design-intelligence.md`, `core/ui-product-contexts.md`, `core/ui-direction-library.md`; add `core/ui-interaction-intelligence.md` when interaction states are a distinct outcome; add `core/data-visualization.md` when analytical meaning is material; read `skills/creative-ui-ux/references/creative-direction-playbook.md` for a substantial direction | `creative-ui-ux` when art direction is primary; use `ui-interaction-design` or `ui-interaction-sweep` only when state-to-feedback work is also a distinct deliverable |
| Product UI, dashboard, CRUD | `core/ui-ux-principles.md`, `workflows/ui-task.md`; add `core/ui-design-intelligence.md` for a new surface, substantial redesign, or visual-hierarchy critique, `core/ui-product-contexts.md` for a relevant user/task lens, `core/ui-direction-library.md` for material style/composition choices, and `core/data-visualization.md` for analytical charts | `enterprise-ui-ux`; use `creative-ui-ux` when a distinctive cross-surface art direction is a central outcome, including for dashboards |
| Landing page, portfolio, public information/action journey, case study | `core/ui-ux-principles.md`, `workflows/ui-task.md`; add `core/ui-design-intelligence.md` for a new surface, substantial redesign, or visual-hierarchy critique, `core/ui-product-contexts.md` for a relevant user/task lens, and `core/ui-direction-library.md` for material style/composition choices; for a landing page connected to supporting visitor routes, read `skills/marketing-portfolio-ui-ux/references/creative-public-experiences.md` | `marketing-portfolio-ui-ux` for visitor narrative and conversion; use `creative-ui-ux` when distinct art direction is central |
| Contextual placeholder wording for user-specified form fields or forms | `core/ui-ux-principles.md`, applicable project form contracts, product voice, and existing design tokens | `form-placeholder-writing`; use `forms-validation` only for a separate validation/submission outcome |
| Platform-specific UI behavior or framework integration | `core/ui-platform-adaptation.md` plus the project's installed framework/platform documentation | Match the affected UI surface; use an engineering skill only for a distinct code or behavior outcome |
| Chart or analytical visualization choice | `core/data-visualization.md`, `core/ui-ux-principles.md`, and `workflows/ui-task.md` | `enterprise-ui-ux` |
| Dedicated accessibility audit or fix | `core/ui-ux-principles.md`, `workflows/verification-reporting.md` | `accessibility-audit` |
| Tokens, primitives, shared patterns, design-system migration | `core/design-system-intelligence.md`, `core/ui-design-intelligence.md` when direction is part of the outcome, `workflows/ui-foundation-pass.md` | `design-system-architect` |
| Frontend state/query correctness | `core/frontend-and-fullstack.md` | `frontend-state-management`; structural extraction uses `architecture-refactor` |
| Giant file, responsibility, dependency refactoring | `core/engineering-principles.md`, `workflows/safe-refactor.md` | `architecture-refactor` |
| Requested backend/API feature | `core/api-backend-intelligence.md`, `workflows/api-feature.md`, `safety/data-and-api-protection.md` | `backend-feature-engineering`; external provider boundaries use `external-service-integrations` |
| Schema, transactions, migrations | `workflows/safe-data-migration.md`, `safety/data-and-api-protection.md` | `database-engineering`; execution keeps its existing approval boundary |
| Frontend performance investigation or optimization | `core/performance.md`, `workflows/verification-reporting.md` | `frontend-performance` |
| API/backend performance or requested cross-layer/whole-application optimization | `core/performance.md`, `core/api-backend-intelligence.md`, `workflows/verification-reporting.md`, `safety/data-and-api-protection.md` | `fullstack-performance-optimization`; use `frontend-performance` for a narrow browser-only outcome and `database-query-optimization` for a measured query bottleneck |
| Testing strategy, coverage, or test repair as the outcome | `workflows/verification-reporting.md` | `testing-strategy` |
| Routine validation of another task | `workflows/verification-reporting.md` only when needed | No extra skill |
| Action risk/approval analysis | `safety/policy.md`, `safety/risk-model.md`, `safety/data-and-api-protection.md` | None needed; application vulnerability review uses `application-security-review`, identity/access policy uses `auth-security` |
| Git add/commit/push command listing split by feature or logical change | `safety/policy.md` | `git-command-listing` |
| Compressed prompt command | `prompts/commands.yaml`, `prompts/README.md` | Match the outcome |
| New fullstack project from a brief, including plan-only delivery requests | `workflows/greenfield-fullstack-delivery.md` | Match the current deliverable; use product discovery when requirements remain open |
| Read-only review of specified local changes before a production action, including possible client/data impact | `safety/data-and-api-protection.md`, changed contracts and the relevant project rollout/recovery evidence | `production-change-review`; distinguish remote Git push from production deployment |
| Explicit production readiness or operational release review | `workflows/production-readiness-review.md`; use linked project runtime context when relevant | Match a distinct deliverable if needed |
| Third-party package, CLI, build plugin or skill trust assessment | `safety/software-supply-chain.md` | `technical-research` for an evidence-based comparison; `dependency-upgrades` for a chosen transition |
| Multiple ordered briefs, FIFO work, or corrections/cancellations across active tasks | `workflows/multi-brief-coordination.md`; use `workflows/session-continuity.md` for an explicit handoff or resume | Match the outcome |
| Other nontrivial single-outcome implementation | `workflows/standard-task.md` | Match the outcome |

Read skill references only when a specific decision requires them. Select a primary UI owner by outcome; creative direction may pair with marketing or enterprise when their narrative or operational requirements are a distinct part of the work. Do not load enterprise and marketing skills together for one surface unless both have separate deliverables. Design-system work owns visual/shared-UI contracts; architecture-refactor owns responsibility/data/dependency boundaries. Frontend performance, accessibility audit, and testing strategy are primary only when those outcomes are requested or a concrete blocker makes them material. Routine UI polish and validation do not load all three.

## Focused fullstack outcomes

For a mixed task, use [skill selection](skill-selection.md) to resolve ownership. The catalog is maintenance evidence, not another startup read.

| Requested outcome | Primary skill |
|---|---|
| Version-specific technical investigation and option comparison | `technical-research` |
| Scope an ambiguous product brief and define acceptance criteria | `product-discovery` |
| Connect an existing frontend route, interactions, and established API into a working feature | `frontend-feature-engineering` |
| Model-dependent features, retrieval, and output quality | `ai-application-engineering` |
| API shapes, compatibility decisions, and producer-consumer acceptance examples | `api-contracts` |
| Database query cost and result-preserving optimization | `database-query-optimization` |
| API/backend and cross-layer runtime performance optimization | `fullstack-performance-optimization` |
| Identity, session lifecycle, access policy, and tenant isolation | `auth-security` |
| Evidence-backed vulnerability findings and scoped hardening | `application-security-review` |
| Form data, validation, submission, and error recovery | `forms-validation` |
| Provider adapters and reliable inbound/outbound integration semantics | `external-service-integrations` |
| Durable work lifecycle, duplicate delivery, and failure recovery | `background-jobs-queues` |
| File validation, ownership, storage lifecycle, and protected delivery | `file-storage-uploads` |
| Browser journey evidence and maintainable end-to-end checks | `browser-e2e-testing` |
| Actionable findings on a bounded change and its consumers | `code-review` |
| Cross-boundary diagnosis and useful operational telemetry | `observability-debugging` |
| Reproducible pipeline artifacts, rollout readiness, and recovery plans | `ci-cd-release-engineering` |
| Live subscription lifecycle and loss/duplicate recovery | `realtime-systems` |
| Backend cache keys, freshness and consistency boundaries | `server-caching` |
| Locale selection, translation resources and internationalized application behavior | `internationalization-localization` |
| Public URL discovery, rendering and indexing-signal consistency | `technical-seo` |
| Dependency compatibility transition and reproducible resolution | `dependency-upgrades` |
| Reproducible local setup, service readiness and owned resource lifecycle | `developer-environment` |
| MCP server capability and tool contract design | `mcp-server-engineering` |
| Agent evaluation design, repeated-run consistency, and comparative behavior evidence | `agent-evaluation-engineering`; `evaluation/repeatability-contract.yaml` when repeated observations are summarized |
| Hosted topology, resource lifecycle or infrastructure as code | `cloud-infrastructure-engineering` |
| Service objectives, failure behavior, capacity or recovery design | `reliability-engineering` |

## Web specialties

Choose by the mechanism the user wants to change. A library in the lockfile alone does not select a specialist. Use the general routes above for ordinary feature work, styling, tests or debugging. Jump to the matching family and read one skill. For two independent outcomes, share the contract or evidence at their boundary.

### Frontend frameworks

- Repair React effect setup, cleanup and dependency lifetimes → `react-effects`
- Define server and client boundaries in the Next.js App Router → `next-server-components`
- Restore Vue reactive tracking across composable boundaries → `vue-reactivity`
- Align Nuxt async data keys and SSR payload reuse → `nuxt-async-data`
- Resolve Angular injector hierarchy and service lifetimes → `angular-provider-scope`
- Trace SvelteKit load dependencies and invalidation → `sveltekit-load`
- Choose Astro island hydration timing and boundaries → `astro-islands`
- Define custom element upgrade and reconnect behavior → `custom-elements`

### Browser architecture

- Diagnose mismatches during the first browser render → `ssr-hydration`
- Manage offline caches and service worker upgrades → `offline-service-worker`
- Move browser computation into cancellable worker jobs → `web-worker-protocol`
- Repair history entries and Back or Forward navigation → `browser-history`
- Coordinate independent frontend mounts and teardown → `microfrontend-lifecycle`
- Constrain iframe message origins and event schemas → `frame-messaging`

### Server frameworks

- Repair Express middleware and async error propagation → `express-error-flow`
- Isolate NestJS request context in provider graphs → `nest-provider-scope`
- Coordinate Django atomic blocks and commit callbacks → `django-commit-hooks`
- Manage FastAPI yield dependencies and resource disposal → `fastapi-dependencies`
- Correct Eloquent relation loading and serialization → `eloquent-relations`
- Trace Spring transactional proxy boundaries → `spring-transaction-proxy`
- Propagate Go HTTP cancellation into downstream work → `go-request-cancellation`

### API delivery

- Bound GraphQL resolver fanout and partial failures → `graphql-resolvers`
- Compose a client specific response from several services → `bff-composition`
- Design outbound subscription delivery and replay → `webhook-publishing`
- Design stable cursor traversal across mutations → `cursor-pagination`
- Reproduce typed client generation from OpenAPI → `openapi-client-generation`
- Specify server quota accounting and 429 responses → `api-rate-limits`

### Data and analytics

- Migrate search indexes while preserving query behavior → `search-reindexing`
- Choose document embedding and reference boundaries → `document-modeling`
- Preserve values across CSV import and export → `csv-round-trip`
- Define browser event semantics and deduplication → `analytics-events`
- Prevent double counting in joined dashboard metrics → `report-grain`

### Quality engineering

- Test mounted components through user interactions → `component-interaction-tests`
- Compare rendered screenshots against reviewed baselines → `visual-regression`
- Verify consumer expectations against a provider → `consumer-contract-tests`
- Model bounded load and latency acceptance thresholds → `load-test-design`
- Generate invariant checks and shrink failing inputs → `property-based-testing`

### Web security and privacy

- Plan CSP enforcement for browser resource loading → `content-security-policy`
- Resolve credentialed CORS and preflight behavior → `cors-policy`
- Protect cookie authenticated state changes from CSRF → `csrf-protection`
- Map proposed web data flows to preventive controls → `web-threat-model`
- Trace personal data collection, retention and removal → `privacy-data-flow`

### Build and platform

- Separate Kubernetes startup, readiness and liveness → `kubernetes-probes`
- Adapt web handlers to edge isolate constraints → `edge-runtime`
- Resolve production bundle paths and missing chunks → `web-build-assets`
- Repair workspace task order and cache inputs → `monorepo-build-graph`

### Content and commerce

- Isolate headless CMS drafts from public content → `cms-preview`
- Reconcile storefront cart lines and server totals → `cart-reconciliation`
- Reconcile asynchronous payment and order states → `payment-reconciliation`
- Resolve purchasable variants from option combinations → `product-variants`
- Keep feature targeting stable across web requests → `feature-flag-rollout`

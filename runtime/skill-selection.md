# Skill Selection and Collaboration

Select by the requested result and the current bottleneck, not by every technology mentioned. Skill selection is the agent's responsibility; the user does not need to type a skill name when the task clearly matches one. This guide is for genuinely mixed tasks and routing detail, not a file to load at every startup.

## Proactive selection by task scope

Make this decision once while framing the task, then reuse the selected skill while the same outcome remains active:

| Scope | Selection behavior |
|---|---|
| **Micro/minor, generic**: a narrow factual answer, a clear typo, a mechanical local edit, or routine syntax repair with no specialist decision | Use the baseline and project context. Do not add a skill just to make the response look thorough. |
| **Light-to-medium, clearly specialized**: a bounded result with decisions owned by a skill, such as contextual form placeholders, feedback for named controls, a feature-split Git command list, or a targeted performance plan | Consult the task map and proactively load the closest primary skill even when the prompt does not name it. |
| **Medium or substantial**: a multi-step feature, meaningful review, uncertain diagnosis, screen-wide interaction pass, or work with several affected contracts | Consult the task map before analysis or implementation. Load the primary skill that owns the requested outcome; use evidence to reassess if the real bottleneck has another owner. |
| **Major or genuinely cross-layer**: several connected outcomes, broad architecture, or work spanning distinct UI, API, data, or operations contracts | Load one primary owner and add a collaborator only when it owns a separate deliverable or decision. Keep dependencies and handoffs explicit. |

Estimate scope from decision complexity, uncertainty, affected users/surfaces/contracts, dependency spread, risk, and verification burden. Prompt length and number of files are clues, not the decision rule. User-invoked skills are honored even for small scoped requests. A direct request to skip an optional skill is honored; applicable safety and project instructions still apply. If no skill closely owns the outcome, do not force one. Never ask the user whether to load an obviously relevant skill, and do not load several skills just because a task mentions several technologies.

Read available skill metadata or task-map names first, load one primary skill and only references that answer a live question. Reuse already active skills rather than repeatedly loading or announcing them. A later source finding may justify switching the owner, but do not load a second specialist unless its subtask is distinct.

Use an adjacent skill only when its distinct deliverable is needed. Pass the accepted facts, implementation locations, contracts that must survive, open decisions, artifact produced, and verification actually performed. A handoff does not expand execution authorization. Ordinary supporting work does not require a new skill.

For an ambiguous request, identify the deliverable the user will review and the decision currently blocking it. Select its owner first. Reassess after reading the actual project evidence if the problem turns out to have a different owner. For example, a request to improve a dashboard may stay with the UI workflow when the API is already sufficient, or expose a distinct contract decision when required data is missing. Report load or verification only when observed. A suggested collaborator is a routing hint, and an implementation or validation claim needs its own evidence.

| Boundary | Owner decision |
|---|---|
| API contract vs implementation | api-contracts owns wire/semantic decisions; backend-feature-engineering implements the accepted use case |
| Database correctness vs speed | database-engineering owns invariants/evolution; database-query-optimization needs a query bottleneck and preserves results |
| Performance scope vs layer owner | `fullstack-performance-optimization` follows the user's frontend, API/backend, cross-layer, or whole-application scope; `frontend-performance` owns a narrow browser-layer outcome; `database-query-optimization` owns an evidenced query bottleneck |
| Auth vs broad security review | auth-security owns identity/access policy; application-security-review traces exploitable trust-boundary paths |
| UI vs state/forms | UI skills own composition; frontend-state-management owns state/cache lifecycles; forms-validation owns input/submission semantics |
| Interaction scope vs art direction | `ui-interaction-design` maps states for a few named controls; `ui-interaction-sweep` covers a whole screen or bounded surface family; `creative-ui-ux` owns cross-surface art direction |
| Placeholder wording vs form behavior | `form-placeholder-writing` owns context-specific field cues and their design-system fit; `forms-validation` owns validation, submission, and recovery semantics; `humanize` owns a separate deep voice pass |
| Creative direction vs surface workflow | creative-ui-ux owns cross-surface art direction when that is a central outcome; enterprise-ui-ux and marketing-portfolio-ui-ux retain operational and visitor-journey outcomes |
| Design system vs refactor | design-system-architect owns shared visual contracts; architecture-refactor owns responsibilities/dependency direction |
| Testing vs browser implementation | testing-strategy selects useful coverage; browser-e2e-testing implements actual browser journeys |
| Debugging vs telemetry | ordinary bugs use debugging workflow; observability-debugging handles cross-service telemetry/evidence gaps |
| Review vs fix | code-review produces supported findings; implementation follows only when requested |
| Specific production change review vs Git listing or full release readiness | `production-change-review` assesses one scoped local diff and its production/client-data risks; `git-command-listing` owns feature-split Git commands; `workflows/production-readiness-review.md` covers broader release readiness; `ci-cd-release-engineering` owns pipeline and rollout implementation |
| Docs vs copy | project-documentation verifies source/ownership; humanize edits dedicated prose/voice while preserving facts |
| Realtime vs jobs | realtime-systems owns client subscription/replay convergence; background-jobs-queues owns durable server execution |
| Server vs client cache | server-caching owns shared/backend consistency and isolation; frontend-state-management owns client query state |
| Localization vs prose | internationalization-localization owns locale infrastructure and formatting; humanize owns editorial voice |
| SEO vs marketing | technical-seo owns crawl/index/render signals; marketing-portfolio-ui-ux owns visual narrative and conversion |
| Upgrade vs release | dependency-upgrades owns version/consumer compatibility; ci-cd-release-engineering owns pipeline/artifact rollout |
| Git command list vs one commit subject | git-command-listing inspects worktree state and drafts feature-split commands; `commit-msg` returns one text-only subject without Git inspection |
| Selective DevBrain reload vs full-source reload or lost conversation state | `devbrain-reload` refreshes only baseline/task-relevant guidance; `devbrain-full-reload` reads the complete current DevBrain text corpus only on explicit request; neither restores prior chat/task details |
| Research vs transition | technical-research compares options and evidence; dependency-upgrades applies a chosen dependency transition |
| Discovery vs documentation | product-discovery defines what should be built; project-documentation describes verified behavior and owns the document structure |
| Project readiness vs product discovery | project-readiness-audit maps verified repository context and gaps; product-discovery scopes the user outcome, flow, and acceptance criteria |
| Impact map vs code review/refactor | change-impact-analysis traces downstream effects read-only; code-review finds concrete defects; architecture-refactor implements structural changes |
| Completion evidence vs test design | the impact-to-evidence workflow maps accepted outcomes to observed checks; testing-strategy owns test-layer and coverage design when that is the requested outcome |
| Frontend feature vs UI and state | frontend-feature-engineering connects the journey; UI skills own visual direction and frontend-state-management owns dedicated state correctness work |
| Model behavior vs provider transport | ai-application-engineering owns model output and fallback; external-service-integrations owns distinct transport and provider reliability work |
| Local setup vs hosted topology vs rollout | developer-environment owns local services; cloud-infrastructure-engineering owns hosted runtime resources; ci-cd-release-engineering owns artifact promotion and rollout |
| MCP contract vs integration | mcp-server-engineering owns the agent-facing protocol and tool behavior; external-service-integrations owns upstream provider behavior |
| Agent evaluation vs implementation | agent-evaluation-engineering owns matched, repeated comparative outcomes and action evidence; ai-application-engineering owns the model feature and fallback behavior |
| Reliability design vs diagnosis | reliability-engineering owns service targets and recovery design; observability-debugging diagnoses observed problems from telemetry |

For an order flow, an accepted API contract can feed backend implementation; schema invariants feed persistence; a durable post-commit event feeds a worker. Load each owner only if that deliverable is actually part of the task. Do not turn the example into a mandatory multi-skill pipeline.

The maintenance-only [catalog](../skills/catalog.yaml) records all skill owners, output artifacts and conditional handoffs. Skills remain independently portable: collaboration names are optional, not required file imports.

## Web decisions

Use the web family headings in [the task map](task-map.md) for a specific mechanism. An app built in React still uses enterprise-ui-ux for a dashboard redesign. Use react-effects when a subscription survives unmount. A stale result in a query cache belongs to frontend-state-management. If an initial render differs before effects run, start with ssr-hydration.

| Requested result | Decision |
|---|---|
| Provider callback handling | external-service-integrations verifies inbound delivery. webhook-publishing owns independent outgoing deliveries. payment-reconciliation decides whether an order may advance. |
| Browser origin issue | cors-policy handles response access, csrf-protection guards cookie based mutations, frame-messaging checks sender identity, and content-security-policy controls resource loading. auth-security owns server access policy. |
| Data discrepancy | report-grain checks aggregation, analytics-events checks collection, csv-round-trip checks interchange, and database-engineering checks stored invariants. |
| Test request | testing-strategy selects layers. For a named technique use its specialist. A screenshot baseline belongs to visual-regression and a complete browser journey to browser-e2e-testing. |
| Release failure | web-build-assets traces emitted URLs, offline-service-worker checks controlled requests, and monorepo-build-graph traces upstream artifacts. A deployment pipeline belongs to ci-cd-release-engineering. |

For mixed outcomes pass the smallest useful evidence, such as a failed asset URL, the request's controlling worker, the build revision and observed response type. Retain the project's installed framework version and permission scope throughout.

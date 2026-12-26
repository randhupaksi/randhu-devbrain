# Skill ownership boundaries

Choose UI ownership by outcome. Enterprise and marketing can pair when both operational and visitor deliverables are independently in scope. Routine UI checks use the active skill; bring in a performance, accessibility or testing specialist for a requested outcome or concrete blocker.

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
| Specific production change review vs Git listing or full release readiness | `production-change-review` assesses one scoped local diff and its production/client-data risks; `git-command-listing` balances small Git change groups and keeps substantial outcomes separate; `workflows/production-readiness-review.md` covers broader release readiness; `ci-cd-release-engineering` owns pipeline and rollout implementation |
| Docs vs copy | project-documentation verifies source/ownership; humanize edits dedicated prose/voice while preserving facts |
| Realtime vs jobs | realtime-systems owns client subscription/replay convergence; background-jobs-queues owns durable server execution |
| Server vs client cache | server-caching owns shared/backend consistency and isolation; frontend-state-management owns client query state |
| Localization vs prose | internationalization-localization owns locale infrastructure and formatting; humanize owns editorial voice |
| SEO vs marketing | technical-seo owns crawl/index/render signals; marketing-portfolio-ui-ux owns visual narrative and conversion |
| Upgrade vs release | dependency-upgrades owns version/consumer compatibility; ci-cd-release-engineering owns pipeline/artifact rollout |
| Git command list vs one commit subject | git-command-listing inspects worktree state and drafts balanced multi-commit commands; `commit-msg` returns one text-only subject without Git inspection |
| Selective vs complete task-scoped DevBrain reload or lost conversation state | `devbrain-reload` refreshes the baseline and selected task guidance; `devbrain-full-reload` fully reads the DevBrain guidance relevant to the stated task, not unrelated repository material; a full-corpus audit is a separate evaluation; neither reload restores prior chat/task details |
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

## Web decisions

Use the web family headings in [the routing index](../task-map.md) for a specific mechanism. An app built in React still uses enterprise-ui-ux for a dashboard redesign. Use react-effects when a subscription survives unmount. A stale result in a query cache belongs to frontend-state-management. If an initial render differs before effects run, start with ssr-hydration.

| Requested result | Decision |
|---|---|
| Provider callback handling | external-service-integrations verifies inbound delivery. webhook-publishing owns independent outgoing deliveries. payment-reconciliation decides whether an order may advance. |
| Browser origin issue | cors-policy handles response access, csrf-protection guards cookie based mutations, frame-messaging checks sender identity, and content-security-policy controls resource loading. auth-security owns server access policy. |
| Data discrepancy | report-grain checks aggregation, analytics-events checks collection, csv-round-trip checks interchange, and database-engineering checks stored invariants. |
| Test request | testing-strategy selects layers. For a named technique use its specialist. A screenshot baseline belongs to visual-regression and a complete browser journey to browser-e2e-testing. |
| Release failure | web-build-assets traces emitted URLs, offline-service-worker checks controlled requests, and monorepo-build-graph traces upstream artifacts. A deployment pipeline belongs to ci-cd-release-engineering. |

For mixed outcomes pass the smallest useful evidence, such as a failed asset URL, the request's controlling worker, the build revision and observed response type. Retain the project's installed framework version and permission scope throughout.

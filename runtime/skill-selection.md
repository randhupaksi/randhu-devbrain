# Skill Selection and Collaboration

Select by the requested result and the current bottleneck, not by every technology mentioned. Routine tasks can use the baseline without a skill. Read metadata first, then one primary skill and only its needed references. This guide is selected for genuinely mixed tasks, never loaded at every startup.

Use an adjacent skill only when its distinct deliverable is needed. Pass the accepted facts, implementation locations, contracts that must survive, open decisions, artifact produced, and verification actually performed. A handoff does not expand execution authorization. Ordinary supporting work does not require a new skill.

For an ambiguous request, identify the deliverable the user will review and the decision currently blocking it. Select its owner first. Reassess after reading the actual project evidence if the problem turns out to have a different owner. For example, a request to improve a dashboard may stay with the UI workflow when the API is already sufficient, or expose a distinct contract decision when required data is missing. Report load or verification only when observed. A suggested collaborator is a routing hint, and an implementation or validation claim needs its own evidence.

| Boundary | Owner decision |
|---|---|
| API contract vs implementation | api-contracts owns wire/semantic decisions; backend-feature-engineering implements the accepted use case |
| Database correctness vs speed | database-engineering owns invariants/evolution; database-query-optimization needs a query bottleneck and preserves results |
| Auth vs broad security review | auth-security owns identity/access policy; application-security-review traces exploitable trust-boundary paths |
| UI vs state/forms | UI skills own composition; frontend-state-management owns state/cache lifecycles; forms-validation owns input/submission semantics |
| Interaction scope vs art direction | `ui-interaction-design` maps states for a few named controls; `ui-interaction-sweep` covers a whole screen or bounded surface family; `creative-ui-ux` owns cross-surface art direction |
| Placeholder wording vs form behavior | `form-placeholder-writing` owns context-specific field cues and their design-system fit; `forms-validation` owns validation, submission, and recovery semantics; `humanize` owns a separate deep voice pass |
| Creative direction vs surface workflow | creative-ui-ux owns cross-surface art direction when that is a central outcome; enterprise-ui-ux and marketing-portfolio-ui-ux retain operational and visitor-journey outcomes |
| Design system vs refactor | design-system-architect owns shared visual contracts; architecture-refactor owns responsibilities/dependency direction |
| Testing vs browser implementation | testing-strategy selects useful coverage; browser-e2e-testing implements actual browser journeys |
| Debugging vs telemetry | ordinary bugs use debugging workflow; observability-debugging handles cross-service telemetry/evidence gaps |
| Review vs fix | code-review produces supported findings; implementation follows only when requested |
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

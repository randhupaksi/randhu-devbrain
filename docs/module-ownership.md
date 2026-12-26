# DevBrain Module Ownership

This map describes the Markdown and YAML sources for DevBrain 4.0.0.

| Concern | Current owner |
|---|---|
| Developer identity and engineering quality | `core/developer-profile.md`; `core/engineering-principles.md` |
| UI/UX quality, design direction, and visual review | `core/ui-ux-principles.md`; `core/ui-design-intelligence.md`; `workflows/ui-task.md` |
| Contextual control states and surface-wide interaction feedback | `core/ui-interaction-intelligence.md`; `ui-interaction-design` for a few controls; `ui-interaction-sweep` for a complete screen or bounded surface family |
| Contextual form placeholder wording and visual-system fit | `skills/form-placeholder-writing/SKILL.md`; reads actual form contracts and preserves existing placeholder tokens |
| Cross-surface creative art direction and expressive interaction | `skills/creative-ui-ux/SKILL.md`; `skills/creative-ui-ux/references/creative-direction-playbook.md` |
| Creative public landing pages and supporting visitor journeys | `skills/marketing-portfolio-ui-ux/SKILL.md`; `skills/marketing-portfolio-ui-ux/references/creative-public-experiences.md`; `core/ui-product-contexts.md` |
| Design system and component consistency | `core/design-system-intelligence.md`; `design-system-architect` |
| Web development specialists | [Portfolio and contracts](v4.0-web.md#portfolio-and-contracts), [catalog](../skills/catalog.yaml), [task map](../runtime/task-map.md) |
| Frontend and fullstack boundaries | `core/frontend-and-fullstack.md`; `core/api-backend-intelligence.md` |
| Performance and evidence | `core/performance.md`; `frontend-performance` for browser-only work; `fullstack-performance-optimization` for API/backend or cross-layer work |
| Collaboration and natural communication | `core/ai-collaboration.md`; `humanize` for deep writing or voice work |
| Safety and sensitive data | `safety/` plus concise always-available baseline boundaries |
| Hosted runtime and production readiness | `cloud-infrastructure-engineering`, `reliability-engineering`, and `workflows/production-readiness-review.md` |
| MCP tool contracts and agent comparisons | `mcp-server-engineering` and `agent-evaluation-engineering` |
| Feature-grouped, text-only Git command proposals | `skills/git-command-listing/SKILL.md`; `safety/policy.md` retains mutation authorization |
| Selective DevBrain context reload | `skills/devbrain-reload/SKILL.md`; `runtime/session-baseline.md` remains the normal entrypoint |
| Explicit full task-scoped DevBrain reload | `skills/devbrain-full-reload/SKILL.md`; reports relevant areas and source coverage |
| Read-only project context readiness | `skills/project-readiness-audit/SKILL.md`; source-backed facts, gaps, and task blockers |
| Broad, evidence-backed quality implementation across connected web repositories | `skills/web-project-quality-upgrade/SKILL.md`; relevant project routes and specialists |
| Read-only cross-layer change impact | `skills/change-impact-analysis/SKILL.md`; evidence-linked consumers, contracts, and validation needs |
| Read-only production change readiness and client/data impact | `skills/production-change-review/SKILL.md`; scoped diff evidence, bounded release status, and explicit unknowns |
| Substantial change acceptance and evidence | `workflows/impact-to-evidence.md`; stable outcome IDs with observed result states |
| Multiple ordered work items, side questions, and scope-specific cancellation | `workflows/multi-brief-coordination.md`; in-session queue only, with persistence by request |
| Repeated agent-run consistency and comparison | `evaluation/repeatability-contract.yaml`; `evaluation/repeatability.cjs` summarizes human-reviewed runs |
| Third-party software trust decisions | `safety/software-supply-chain.md` |
| Product context and project facts | Project `AGENTS.md`/`CLAUDE.md`; optional files under `project-templates/` |
| Prompt shortcuts and routing | `prompts/commands.yaml`; `runtime/task-map.md` |
| Specialist maintenance inventory and runtime ownership decisions | `skills/catalog.yaml` for maintenance; `runtime/skill-selection.md` and `runtime/routes/ownership-boundaries.md` for runtime |
| Host integration | `adapters/` templates; `install/` implementation and documentation |
| Evaluation contracts and observed evidence | `evaluation/`; dated release reports in `docs/` |

## How the pieces fit

1. The host loader points the session to DevBrain's baseline and applicable project instructions.
2. The baseline defines global precedence and safety. The task map routes the requested outcome to selective guidance.
3. Core principles explain reusable reasoning. A workflow explains a task procedure. A skill owns a specialist result and can link to detail that is needed only in that case.
4. The project's instructions and context own project-specific facts. They can override DevBrain preferences when the change is within platform and safety requirements.
5. Evaluation separates package structure, installer behavior, scenario expectations, and observed native model sessions.

This is an ownership map, not a required chain of files. A focused task usually needs only a subset.

## Current package facts

The stable manifest release is 4.0.0 with 100 skills and 387 task contracts. The current source follow-up has 101 skills and 391 contracts. The historical benchmark retains 22 cases, including the six-case [3.7 comparison](v3.7-evaluation.md). See [4.0 validation evidence](v4.0-web.md#validation-scope) and the [individual skill audit](v4.0-quality-audit.md) for current scope and limits.

## Relationship model

Skills are selected by the outcome they own. A collaborator is conditional: use it when a distinct decision or artifact belongs to that owner, not merely because two subjects are nearby. For example, implementing a backend use case may consume an accepted API contract and database constraints; redesigning those contracts is separate work unless requested.

Shared principles belong in `core/`, task procedures in `workflows/`, and specialist implementation details in the relevant skill. Project-specific stack choices, visual identity, product rules, endpoints, and commands remain in project context. Evaluation data tests these boundaries but does not become runtime policy.

## Historical context

Older audit and release documents describe the decisions and evidence available at their recorded dates. The original conceptual DOCX and optional v3.0 product-guide DOCX files were removed from the current tree because they were obsolete; historical copies remain only in earlier Git history. They are not operational sources and should not be restored as current guidance.

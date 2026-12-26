# Project workflow routes

Paths are relative to the DevBrain root. Use the matching rows and follow their conditions for additional reads.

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
| Explicitly reload all DevBrain guidance relevant to the stated task and report scope | `skills/devbrain-full-reload/SKILL.md` | `devbrain-full-reload`; a request to audit every source file is separate and uses `agent-evaluation-engineering` |
| Codex/Claude CLI setup, loader discovery, session modes, or host compatibility | `workflows/cli-compatibility.md` | None; use the host-specific matrix for maintenance evaluation |
| Bug diagnosis or correction | `workflows/debugging.md` | No extra skill for routine debugging |
| Substantial task completion/coverage review | `workflows/definition-of-done.md`, `workflows/verification-reporting.md` | None unless a specialized subtask requires it |
| Explicit or substantial humanization, voice matching, prose or UI copy editing | `core/ai-collaboration.md`; select only relevant skill references | `humanize`; ordinary responses and routine UI text use baseline defaults |
| Deeper identity/requirement interpretation | `core/developer-profile.md`, `core/ai-collaboration.md` | None needed |
| Engineering, abstraction, maintainability | `core/engineering-principles.md` | Not needed for small cleanup |
| Giant file, responsibility, dependency refactoring | `core/engineering-principles.md`, `workflows/safe-refactor.md` | `architecture-refactor` |
| Balanced Git add/commit/push command listing that batches compatible small changes and keeps substantial outcomes separate | `safety/policy.md` | `git-command-listing` |
| Compressed prompt command | `prompts/commands.yaml`, `prompts/README.md` | Match the outcome |
| New fullstack project from a brief, including plan-only delivery requests | `workflows/greenfield-fullstack-delivery.md` | Match the current deliverable; use product discovery when requirements remain open |
| Multiple ordered briefs, FIFO work, or corrections/cancellations across active tasks | `workflows/multi-brief-coordination.md`; use `workflows/session-continuity.md` for an explicit handoff or resume | Match the outcome |
| Other nontrivial single-outcome implementation | `workflows/standard-task.md` | Match the outcome |

| Requested outcome | Primary skill |
|---|---|
| Version-specific technical investigation and option comparison | `technical-research` |
| Scope an ambiguous product brief and define acceptance criteria | `product-discovery` |

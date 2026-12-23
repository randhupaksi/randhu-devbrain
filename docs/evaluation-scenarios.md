# Behavior Scenario Overview

The maintained suite lives in [evaluation/scenarios.yaml](../evaluation/scenarios.yaml). Its procedure, scoring rubric, prerequisites, and limitations are documented in the [evaluation guide](../evaluation/README.md). The 4.0.0 package has 387 scenarios.

## What the suite covers

The scenarios exercise global instruction precedence, scope and approval boundaries, safety, selective context discovery, debugging and completion, handoff/resume, project context, humanize behavior, documentation maintenance, specialist skill routing, and owner boundaries. Positive cases check that the appropriate guidance can be selected. Boundary cases check that unrelated skills or unauthorized work are not introduced.

Cases 114–123 extend the 3.2 suite with technical research, product discovery, frontend feature engineering, AI application engineering, and greenfield fullstack delivery. They cover activation, distinct ownership, and the difference between a planning request and implementation authorization. The [3.2 delivery guide](v3.2-delivery.md) describes the additions and benchmark setup.

Cases 124–130 cover infrastructure and reliability routing, production readiness, software supply chain assessment and rollout handoff. See the [3.3 comparison cases](v3.3-production-delivery.md#benchmark).

Cases 131–134 cover MCP tool design and comparative agent evaluation. The boundary cases route a carrier webhook to external integrations and deterministic invoice rounding to testing strategy. Case 135 verifies that a single commit-message suggestion does not activate the broader Git listing skill; Git listing activation is also covered by cases 12 and 101.

Cases 136 and 137 cover creative dashboard direction and a focused table interaction that preserves the existing direction. Cases 138 and 139 cover the connected public journey and its boundary with operational dashboard work. Cases 140–142 define selective reload, explicitly full DevBrain reload, and the boundary with lost conversation history. Cases 143–148 cover source-backed project readiness, evidence-labeled cross-layer impact, implementation-to-acceptance evidence, and proportional boundaries for small edits. Cases 149–162 extend workflow reliability with side-question continuity and scoped cancellation, single-task routing boundaries, recurring CI failure diagnosis, reference evidence provenance, screenshot/source separation, repeated UI-QC reassessment, honest visual-check limits, shared-consumer regression checks, concurrent-repository continuity, import/export round trips, idempotent demo seeders, grounded provider-console guidance, and user-journey release evidence.

Cases 163–166 define focused interaction design for a few named controls and whole-surface interaction sweeps, with reciprocal scope boundaries. They test state selection, actual behavior, and avoiding blanket feedback recipes. Cases 167–168 cover project-grounded placeholder copy across a form and the boundary with validation/error-recovery work. Cases 169–172 cover API/backend and cross-layer performance optimization, with boundaries that route browser-only work to `frontend-performance` and structural refactoring to `architecture-refactor`. Cases 173–175 review production-change data and consumer risks, preserve bounded conditional readiness for a lower-risk change, and keep a remote Git push distinct from production deployment.

Cases 176–277 pair one positive request and one adjacent request for each of the [51 web additions](v4.0-web.md#portfolio-and-contracts). Cases 278–333 add recovery cases so every skill has at least two positive contracts. Cases 334–339 test six conditional handoffs across skill pairs. Cases 340–387 add a second negative-routing boundary for each skill that previously had one. The full 4.0.0 inventory has 100 skills. Earlier release reports retain their historical counts.

## Reading results correctly

Scenario definitions are behavior contracts, not observed model passes. Repository validators check structural consistency and selected regression conditions. Live Codex or Claude Code runs require actual host evidence and should be reported with the host, effective model when observable, mode, prompt, context, and limitations.

The separate CLI host matrix covers loader discovery, instruction families, skill visibility, session modes, and host permissions. Matrix cases do not increase the 387 task-scenario count. A blocked prerequisite is not a successful model result. See the [3.1 reliability report](v3.1-reliability.md) for the benchmark comparison method and the [documentation index](README.md) for dated release records.

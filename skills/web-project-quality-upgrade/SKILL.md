---
name: web-project-quality-upgrade
description: Implement evidence-backed quality improvements across an existing web system's connected UI and API repositories. Use for broad project cleanup or modernization; focused changes belong to their owning specialist.
metadata:
  short-description: Improve existing web projects across UI and API
---

# Web Project Quality Upgrade

## Ownership

Own an end-to-end, evidence-led quality upgrade of an existing web system when the user asks to clean up, modernize, or improve it broadly. This skill coordinates relevant DevBrain guidance and implements the in-scope improvements; an inventory of findings is only an intermediate step.

Use it for a broad baseline upgrade across one or more connected web repositories, such as an API and its dashboard. If the user explicitly requests a read-only QC, review, or audit, preserve that boundary. A narrow feature, bounded diff, focused security review, or single technical bottleneck belongs to its specialist owner.

## Establish the project boundary

1. Confirm each repository root, its project instructions, and whether the repositories actually share a product or contract. Do not infer that similarly named repositories belong together.
2. Inspect each worktree's staged, unstaged, and relevant untracked state before editing. Preserve user changes and keep existing diffs out of the upgrade unless the user includes them.
3. Identify the user-facing outcome and the project contracts that must survive, including routes, API behavior, data meaning, access rules, visual identity, and supported environments.
4. Read `runtime/task-map.md` and only the route pages, DevBrain principles, safety guidance, workflows, skills, and references that apply to the observed project and requested scope.
5. If the user requests a full DevBrain load, use `devbrain-full-reload` for complete task-relevant guidance. Do not scan unrelated skills or treat the full catalog as a required checklist.

## Find improvements from project evidence

Trace actual entrypoints and important paths before proposing or changing architecture. For connected UI and API repositories, follow the relevant behavior from the screen or client through the API and data boundary, and back to user-visible states.

Look for concrete improvements in the areas the project evidence makes relevant: correctness, maintainability, architecture, UI/UX, accessibility, API and data contracts, security, performance, testing, and operational behavior. Select specialists by the requested outcome and observed mechanism. Do not load every specialist or apply every DevBrain principle to every file.

Prioritize defects, risky coupling, broken or unclear user flows, inconsistent contracts, missing important states, unsafe data handling, and maintainability problems with a concrete cost. Do not rewrite code solely to match personal style, modernize dependencies without a need, or treat age or unfamiliar patterns as defects by themselves.

Group the work by independent user-visible or engineering outcomes. For each outcome, record the evidence, affected consumers, risk, dependencies, and relevant acceptance checks. Separate confirmed problems from hypotheses and unknowns. Keep the plan short enough to begin work; do not make a plan-only response when the user asked for implementation and the safe work is clear.

## Implement the upgrade

Implement the agreed in-scope outcomes in reviewable slices, preserving project behavior and contracts unless the user explicitly asks to change them. Complete routine, reversible improvements without asking for approval at every file or choice. Stop only for a material product decision, missing access that blocks the work, or a protected operation requiring separate authorization.

For each slice:

- Trace consumers and interfaces before changing shared behavior.
- Keep fixes with the tests, configuration, and direct consumers needed for a valid result.
- Prefer small structural improvements that remove a verified source of bugs or maintenance cost over broad rewrites.
- Preserve authorization, tenant isolation, validation, and data integrity.
- Do not use production or client data for exploratory checks. Use synthetic or isolated local fixtures.
- Do not deploy, push, run destructive migrations, or alter production data as part of a quality upgrade without specific authorization for that action and target.

If a safer improvement depends on a contract or product choice, finish independent safe work and state the exact decision that remains. Do not silently change API or data semantics to make implementation easier.

## Verify and finish

Read the project-provided validation commands before running them. Run relevant, non-destructive checks for changed outcomes and report the commands and actual results. For visible UI changes, inspect the affected states in the running interface when available. For API changes, check relevant contracts and failure cases. If an environment or check is unavailable, state the gap instead of claiming success.

The task is complete when every in-scope safe outcome is implemented, relevant checks have been reported, and any blocked or deferred work has a concrete reason and next decision. Do not claim that an entire project is clean, secure, or production-ready from a partial inspection.

## Report

Summarize:

- The project and repositories covered.
- The outcome groups implemented and their user or maintenance effect.
- The important paths or contracts changed.
- Validation actually run and its results.
- Remaining risks, uninspected areas, or decisions that blocked completion.

Use `code-review` for a separately requested independent review of a bounded diff. Use `project-readiness-audit` when the requested outcome is a read-only map of verified project context and gaps. Use `production-change-review` for a separate release or production-impact decision.

# Impact-to-Evidence Workflow

Use this connected workflow for substantial changes with unclear project context, multiple affected layers, explicit acceptance criteria, or a requested evidence review. Small, well-scoped changes keep the lightweight baseline workflow. Select only the stages the task needs; this is not a required four-skill pipeline.

## 1. Project Readiness Map when needed

Use `project-readiness-audit` when the repository is unfamiliar or task-relevant project context is missing. Produce source-linked confirmed facts, inferences, unknowns, and conflicts. Keep the audit read-only. General product requirements belong to `product-discovery`, and project-documentation owns requested context-file edits.

### Optional reference-parity map

When the user explicitly asks to learn from or compare against another project, map only the relevant reference surfaces. Record the source path or behavior inspected, confirmed facts and unknowns, the user's accepted outcome, dependencies, and separate NOT_REVIEWED, ANALYZED, IMPLEMENTED, VERIFIED, BLOCKED, or DEFERRED states. UI, API, domain flows, data, import/export, and validation are candidate surfaces, not a mandatory checklist. Revisit affected entries when the reference changes. A reference describes precedent and behavior; the current user's request and active project contracts still define the authorized outcome. Keep this map in session context unless a persistent artifact is requested.

## 2. Map cross-layer impact when needed

Use `change-impact-analysis` for an explicit impact request or a substantial change crossing shared consumers/contracts. Trace only evidence-backed edges and name the canonical domain owner. Do not repeat this stage for a routine local change or turn a possible effect into a requirement.

## 3. Keep acceptance observable

For substantial implementation or a requested completion ledger, split accepted outcomes into stable IDs (`A1`, `A2`, …). Keep the ledger proportional; do not create a persistent tracking file unless asked.

| ID | Accepted outcome | Affected surface | Implementation/evidence | Check and observed result | Status |
|---|---|---|---|---|---|
| A1 | Observable user or contract result | Route/API/data/etc. | Changed path or artifact | Exact command/interaction and result | `PASS`, `FAIL`, `BLOCKED`, or `NOT_RUN` |

Each PASS needs evidence that directly exercises the outcome. A test command that did not run, a plan, a source edit, or a prior-session result is not current PASS evidence. For UI, identify state and viewport and link a captured artifact only when actually produced. For APIs/data, tie evidence to compatibility, authorization, invariants, and meaningful negative cases when affected. Keep blocked/unrun work visible; never average a critical safety failure into a quality score.

## 4. Close with evidence, not a blanket claim

Review the changed paths against accepted IDs, relevant consumers, and the worktree. Distinguish **implemented and verified**, **implemented but unverified**, **blocked**, and **not done**. A concise completion message can summarize the ledger; routine tasks do not need a stored report. `definition-of-done.md` selects applicable criteria; `verification-reporting.md` owns evidence and claim wording.

## 5. Evaluate agent reliability as a separate experiment

When the task is to compare agent behavior, use `agent-evaluation-engineering` and the repeatability contract. Freeze prompt, fixture, model/effort, host, and environment; run independent fresh sessions; keep evaluator expectations outside model context. Report coverage, within-condition consistency, matched control/treatment outcomes, and critical failures separately. Repeated runs are descriptive evidence, not statistical significance or universal host parity.

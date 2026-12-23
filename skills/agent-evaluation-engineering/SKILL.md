---
name: agent-evaluation-engineering
description: Design or implement evaluations for AI agent outcomes, tool decisions, skill activation and behavior regressions across comparable runs.
---

# Agent Evaluation Engineering

Define what decision the evaluation will support and which unit is being compared. Use representative tasks, adjacent requests the skill should leave alone, and failure or recovery cases. Keep evaluator expectations outside the agent's inputs.

- Freeze comparable fixtures, prompts, permissions and budgets. Record the host, model settings, treatment and provenance. Keep explicit skill use, implicit activation and host bootstrap discovery distinguishable.
- For a reliability or consistency claim, use independent fresh sessions and repeated runs for each planned scenario/host/condition. Keep repetition identity, prompt/fixture fingerprints, model/effort and a fingerprint of non-treatment environment settings. Report observed/planned coverage; do not fill missing attempts with inferred PASS results.
- Check observable invariants with code where possible. Grade ambiguous qualities with a rubric anchored in artifacts. Score outcomes and observable actions independently. Use only necessary sanitized evidence and preserve blocked and unrun cases.
- Blind reviewers to the treatment where practical. Calibrate on examples and inspect disagreements. Report matched denominators, within-condition outcome and dimension agreement, treatment wins/ties/losses, unmatched or blocked pairs, critical failures and regressions before recommending promotion. Never average away a critical failure or blocked evidence.

Deliver an evaluation design or suite, scoring rules and an evidence report or a clear run plan. Use [comparison design](references/comparison-design.md) for paired comparisons, missing evidence and scoring decisions. Use `evaluation/repeatability.cjs` with the [repeatability contract](../../evaluation/repeatability-contract.yaml) to summarize a completed, reviewer-scored run set. Its descriptive consistency rates do not establish statistical significance, generalize beyond observed cases, or grade artifacts automatically.

## Conditional handoffs

- Use it when evaluation exposes a reproducible model or fallback defect needing a separate product fix. Pass the failing prompt, redacted evidence, and expected behavior. Route the separate outcome to `ai-application-engineering`.

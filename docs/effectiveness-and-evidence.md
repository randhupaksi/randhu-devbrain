# Effectiveness and Evidence

DevBrain is intended to help an AI coding assistant select and apply relevant engineering guidance. Its current evidence supports package structure and some observed task behavior. It does not establish a general productivity gain or guarantee that every host will follow every skill.

## What the evidence can show

| Evidence | What it supports | What it does not prove |
|---|---|---|
| Source and repository checks | The maintained files, links, metadata, routing contracts, and package rules are structurally consistent | That a model will choose the right guidance or produce correct code |
| Skill-system contracts | Each skill has positive and boundary routing cases, with recovery and cross-skill cases in the suite | That all contracts passed in native model sessions |
| Installer tests and Doctor | Simulated profile behavior and managed-file integrity against this checkout | That a live host discovered or followed the installed files |
| Guided host observations | What happened in the specific host, session, prompt, and cases recorded | Repeatability, universal host behavior, or results for unobserved tasks |
| Matched task comparisons | A scoped difference in observed outcomes under the compared conditions | General gains beyond the tested tasks and setup |

## Current DevBrain 4.0 evidence

The stable 4.0.0 release contained 100 managed skills and 387 routing contracts. The current source follow-up contains 101 skills and 391 contracts, with at least two positive and two boundary contracts per skill. The machine-readable and readable audits record ownership, routing, handoffs, and source review. These are source and synthetic-test results, not native model outcomes.

The 4.0 report records 12 guided, read-only Codex observations against the release-era source. All 12 responses named the intended owner and 11 had a confirmed skill-file read. The runs were limited to selected positive prompts and did not establish automatic host discovery, negative-routing accuracy, repeatability, or outcomes across all 100 release skills. Claude behavior was not scored because the CLI session could not refresh expired authentication. The four new source contracts have not been scored as native outcomes, and there is no full native evaluation of all 391 current contracts.

The latest dated evidence and its scope are in the [4.0 web development report](v4.0-web.md), [individual skill audit](v4.0-quality-audit.md), and [host compatibility matrix](../evaluation/cli-host-matrix.yaml). Their dates and limits matter. Do not treat a historical result as a fresh run.

## How to assess DevBrain on your task

1. Define the requested outcome and the project's acceptance checks.
2. Start a fresh host session and keep the prompt, project fixture, host mode, and permissions clear.
3. Record the guidance the host actually loaded when that evidence is available. Keep automatic discovery separate from manually supplied context.
4. Review the selected skill, tool actions, resulting changes, and validation against the project's contracts.
5. For a comparison, hold the task and conditions constant, repeat independent sessions, and score observable outcomes separately from writing style.

The [evaluation guide](../evaluation/README.md) describes the maintained suites and evidence rules. Do not infer token savings or fewer rate limits from selective-loading design. Context size varies by task, host, and selected references. No current package evidence establishes those benefits.

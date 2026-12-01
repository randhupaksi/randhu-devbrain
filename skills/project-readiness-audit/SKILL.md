---
name: project-readiness-audit
description: Audit how well an unfamiliar repository's verified project context supports a substantial task, then report confirmed facts, gaps, conflicts, and the smallest useful next reads. Read-only unless a separate documentation change is requested.
metadata:
  short-description: Map verified project context and gaps
---

# Project Readiness Audit

Use when the user asks to understand, onboard, or assess project context before substantial work, or when a named task cannot be scoped without a repository-wide orientation. Do not activate for a small, already-understood change. General product shaping belongs to `product-discovery`; maintaining project instructions belongs to `project-documentation`.

## Build a source-backed readiness map

1. Confirm the repository root, applicable project instructions, current requested task, and worktree state. Preserve staged and unstaged work.
2. Inspect a narrow path from the repository entrypoints: README/project index, manifests and scripts, application entrypoints, relevant architecture/API/design docs, and validation commands. Trace only the consumers relevant to the requested task.
3. Exclude `.git`, dependency/build/cache output, generated artifacts, `.env` files, credentials, private/client data, databases, and external/reparse targets. Do not execute commands just because documentation mentions them.
4. Record each material fact with its source path and classify it as **confirmed**, **inferred**, **unknown**, or **conflicting**. A file's presence alone does not prove it is current or used.
5. Review task-relevant context domains: product/user outcome, stack/runtime, architecture/entrypoints, UI identity, API/data/authorization, and validation/operations. Mark a domain not relevant when evidence shows the task does not depend on it; do not fill a universal checklist for symmetry.
6. Identify blockers to the stated task separately from useful future cleanup. Ask only for missing facts that materially affect product behavior, contracts, authorization, data, or an irreversible decision.

## Deliver the map

Return a concise **Project Readiness Map** with:

- repository/task scope;
- relevant verified facts and evidence paths;
- inferred, unknown, or conflicting facts (kept visibly separate);
- task blockers and the minimum decision needed, if any;
- suggested next files or owners only when they unblock the task.

Do not invent a numeric readiness score. Do not write a project context file unless the user separately requests that edit. A completed audit does not authorize implementation, service startup, data access, installation, or deployment.

Hand accepted feature intent to `product-discovery`; hand a verified context gap to `project-documentation` only when documentation is requested; hand cross-layer downstream tracing to `change-impact-analysis` when that is a distinct deliverable.

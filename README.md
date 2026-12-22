# DevBrain

## A practical instruction and skill system for Codex and Claude Code

DevBrain gives Codex and Claude Code a portable set of engineering instructions and specialist skills. It helps an agent find the project rules and DevBrain guidance that fit the requested task. The host model still performs the reasoning and coding; DevBrain supplies context and routing, not a new model or service.

Use DevBrain to carry reusable working principles across repositories while each project keeps its own stack, product rules, API contracts, visual identity, and verification commands. The agent starts with a small shared baseline, then reads deeper guidance when the task calls for it; it does not need every skill for every request.

### What it helps with

The skill set covers frontend and UI/UX, backend and APIs, data and security, architecture, testing, performance, operations, production-change review, documentation, and product copy. The [skill catalog](skills/catalog.yaml) explains each skill's purpose and when another specialist may help.

### What a typical task looks like

1. Codex or Claude Code reads the session baseline and any applicable project instructions.
2. DevBrain's task map points to relevant principles or a workflow, and the agent proactively loads a matching specialist when a bounded or substantial outcome clearly belongs to it—even when the user does not name the skill.
3. The agent completes the task and checks it against the project's contracts and verification steps when available.

DevBrain keeps the scope proportional: a small generic task may need only the baseline, while a focused form-copy task can proactively load its writing specialist. A cross-domain task can use multiple specialists only when their outputs connect. See [the skill-selection guide](docs/skill-system.md#how-skill-selection-works) and [how DevBrain works](docs/architecture.md) for the loading model and source boundaries.

## Try DevBrain

From PowerShell at the repository root, preview and then apply the user-level integration. The default target is both Codex and Claude Code. Use the `-Tool Codex` or `-Tool Claude` option to choose one host.

~~~powershell
# Preview the changes; -WhatIf does not create folders or backups
.\install\install-bootstrap.ps1 -Tool Both -WhatIf

# Apply after reviewing the preview
.\install\install-bootstrap.ps1 -Tool Both

# Check source-to-profile file integrity without changing anything
.\install\verify-installation.ps1 -Tool Both
~~~

For an existing installation, use the [update and recovery guide](install/README.md#update-an-existing-installation) instead of running the first-time installer again. The read-only [DevBrain Doctor](install/README.md#verify-an-installation) checks managed files against this checkout. After installing or updating, start a fresh host session; file integrity does not prove that a running host discovered the loader or followed its instructions.

## Current package status

The manifest's latest stable release is **DevBrain 3.9.1**, a patch in the 3.9 release line. It contains 49 packaged skills and 175 task behavior contracts, including evidence-based review of local changes before production release. Source, synthetic, and installer checks are recorded separately from native Codex/Claude discovery and behavior. See the [3.9.1 performance/UI evidence](docs/v3.9.1-performance-optimization.md), [production change review evidence](docs/v3.9.1-production-change-review.md), [documentation index](docs/README.md), and [changelog](CHANGELOG.md).

## How the repository is organized

| Area | Responsibility |
|---|---|
| `runtime/` | Session baseline, selective task routing, compatibility entry points |
| `core/` | Global engineering, collaboration, and UI/UX decision frameworks |
| `safety/` | Cross-cutting safeguards and deeper risk analysis |
| `workflows/` | Task procedures, handoffs, debugging, project context, and delivery |
| `prompts/` | Short commands with intent, mode, and routing |
| `skills/` | 49 portable specialists selected by outcome in the current stable package |
| `adapters/` and `install/` | Codex/Claude loader templates and explicit installer/updater |
| `project-templates/` | Optional project context documents with clear ownership |
| `evaluation/` | Behavior contracts, package checks, and maintenance-only evaluation tools |
| `docs/` | Current usage guides, architecture, release evidence, and history |

The [skill catalog](skills/catalog.yaml) defines inputs, outputs, and conditional collaborators. Skills are self-contained for installation; DevBrain does not require a third-party skill package or humanizer service.

## Project context and scope

DevBrain stores reusable methods and engineering judgment. The active repository stores its own technology versions, product rules, API contracts, visual identity, data permissions, file ownership, and verification commands. Optional files under `project-templates/` help organize that context when a project needs them; they are examples to adapt, not files every repository must adopt.

The latest user instruction controls the task after platform and safety requirements. DevBrain does not authorize a deployment, data migration, host installation, or other external side effect by itself. The agent checks the requested scope and applicable project instructions before acting.

## Quality and evidence

DevBrain separates package checks from observed model behavior. Repository validation checks source structure and links; skill tests check catalog, routing, and packaging contracts; simulated installer tests check target layout and preservation. Scenario files define behavior to evaluate. Passing a structural check does not prove that a host loaded the files or that every model response follows them.

Native comparisons require fresh Codex or Claude sessions, matched prompts, and recorded evidence. The current candidate's host-specific behavior is described only where it has actually been observed; package validation is not a general model-quality claim. The full benchmark contains 22 cases, with a focused six-case comparison documented in the [3.7 evaluation guide](docs/v3.7-evaluation.md).

## Where to go next

- [First-time setup, update, and recovery](install/README.md)
- [Documentation index](docs/README.md): choose a topic or find dated release evidence.
- [Architecture](docs/architecture.md) and [module ownership](docs/module-ownership.md): understand loading and canonical sources.
- [Skill system](docs/skill-system.md) and [skill catalog](skills/catalog.yaml): find or extend a specialist.
- [DevBrain Reload](skills/devbrain-reload/SKILL.md) and [DevBrain Full Reload](skills/devbrain-full-reload/SKILL.md): recover selectively or explicitly inspect the complete DevBrain source.
- [Changelog](CHANGELOG.md): review dated release history.

Older release reports preserve the scope and evidence from their original dates. They are not current setup instructions or proof of behavior in a later host version.

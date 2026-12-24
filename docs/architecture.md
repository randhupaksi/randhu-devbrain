# DevBrain Architecture

DevBrain is a file-based knowledge system. It keeps always-loaded guidance small and routes deeper guidance by task, so the host can apply relevant context without loading the entire repository.

## Loading model

1. **Session baseline:** precedence, collaboration, safety, autonomy, context lifecycle, and basic workflow. Read once per coding session.
2. **Task modules:** the routing index and chosen route pages identify the core principles, safety analysis, or workflow needed for the current decision.
3. **Skill and references:** select a portable skill by the requested outcome and open supporting references only when they affect the work.
4. **Project context:** the active project's instructions own technical and product facts, including stack, visual identity, contracts, permissions, and verification commands.

This is selective routing, not a required sequence. A focused task should stay focused; a multi-domain task can involve several owners when their outputs connect.

## Session flow

```mermaid
flowchart TD
    H[Codex or Claude Code host] --> B[Session baseline]
    H --> P[Project AGENTS.md or CLAUDE.md]
    B --> I[Interpret current requested outcome]
    P --> I
    I --> T[Task map]
    T --> M[Relevant core, safety, or workflow modules]
    M --> S[One primary skill when useful]
    S --> R[Needed skill references]
    S --> X[Optional handoff with a distinct artifact]
    I --> O[Complete request and verify evidence]
    R --> O
    X --> O
```

Host discovery is an integration concern. The files describe intended routing and package contents. Live host evidence is required to claim that a particular Codex or Claude session loaded them. The [CLI host matrix](../evaluation/cli-host-matrix.yaml) records those checks separately from content and installer validation.

## End-to-end task path

The flow has two separate parts: getting DevBrain files into a host profile, then using them during a task.

### 1. Connect the checkout to the host

The installer renders a host-specific global loader from the templates in `adapters/`. The managed loader records the DevBrain root and asks the host to read `runtime/session-baseline.md` at the start of a coding session. The installer also reads the skill IDs from `devbrain.yaml` and copies those skill folders into the selected host skill location. It does not copy the whole DevBrain repository into every project.

Codex and Claude Code use different global loader locations and can differ in project-instruction discovery, skill visibility, session mode, and permission behavior. The adapters and [CLI compatibility matrix](../evaluation/cli-host-matrix.yaml) own those differences. A successful install or file-integrity check does not prove that a live host loaded the instructions.

### 2. Load the shared operating rules

At session start, the baseline establishes precedence, safety and approval boundaries, collaboration, task-scope decisions, and the expectation to preserve project instructions. It is the only DevBrain file configured as always loaded. It does not contain every skill.

The host may discover project `AGENTS.md` or `CLAUDE.md` files according to its own rules. The baseline also directs the agent to read applicable project instructions. Those files own project-specific facts such as stack, API contracts, permissions, visual identity, and validation commands.

### 3. Route the request

The agent interprets the latest user request and identifies the outcome, scope, affected contracts, and risks. `runtime/task-map.md` points to the route pages in `runtime/routes/` for relevant principles, safety guidance, workflows or specialist skills. `runtime/skill-selection.md` helps when a request has multiple connected outcomes.

Maintain skill ownership, inputs, outputs, examples and handoffs in `skills/catalog.yaml`. Runtime selection uses the index, relevant route pages and available skill metadata. Open the catalog for maintenance.

### 4. Load the procedure and needed detail

When a skill clearly owns the outcome, the agent reads that skill's `SKILL.md`. It may read a reference in the same skill folder when a live decision needs that detail. A second skill is useful when it owns a distinct connected outcome, such as a separate API contract decision alongside a UI feature.

An ordinary reload refreshes selected context. For an update-driven refresh with a reliable change list, it refreshes affected guidance and reuses unchanged material still active in the session. An explicit full reload, under the current definition, reads all DevBrain guidance relevant to the stated task. Neither mode reads prior conversation history. A request to audit every DevBrain source file is a separate evaluation task.

### 5. Work and verify in the project

DevBrain supplies guidance. The host model performs the reasoning and coding using tools that the host makes available. The agent follows the requested scope and project contracts, runs relevant checks where available, and reports actual changes and evidence. DevBrain text does not grant permission for a migration, deployment, Git operation, or other protected action. The host's configured permissions and sandbox remain the enforcement controls.

### 6. Update the right layer when guidance changes

The runtime baseline and task modules are read from the checkout named by the loader. Packaged skills are copied to the host profile. If a skill changes, run the updater to refresh its installed copy. After an update, start a new session and separately verify file integrity and live host discovery. The [installation guide](../install/README.md) covers preview, update, backup, and recovery.

| Layer | Main owner | Role in the task |
|---|---|---|
| Host integration | `adapters/`, `install/` | Connect the host to the checkout and expose managed skills |
| Shared startup | `runtime/session-baseline.md` | Set common rules and guide initial task framing |
| Task routing | `runtime/task-map.md` | Point to relevant modules and specialist skills |
| Skill selection | `runtime/skill-selection.md`, `runtime/routes/ownership-boundaries.md` | Resolve ownership, boundaries, and optional handoffs |
| Task procedure | `skills/<id>/SKILL.md` | Provide specialist steps and evidence expectations |
| Deeper detail | `skills/<id>/references/` | Answer a specific question for that task |
| Project facts | Project `AGENTS.md` or `CLAUDE.md` | Supply stack, product, data, permissions, and checks |
| Execution evidence | Project source and checks, reviewed by the agent | Show what changed and what validation actually ran |

## Context and source boundaries

| Information | Owner | Why it belongs there |
|---|---|---|
| General engineering standards, collaboration, and decision behavior | `runtime/` and `core/` | Reusable across repositories |
| Risk handling and protected operations | `safety/` and the baseline | Boundaries that apply across task domains |
| A procedure for a recurring task | `workflows/` | Steps and exit evidence without making the procedure a permanent global preference |
| Specialist behavior and optional deeper detail | `skills/<name>/` | Disclosed only when that outcome applies |
| Stack, business rules, permissions, product identity, and commands | Project instructions and optional project context | Those facts change by repository |
| Current package ownership and release evidence | `devbrain.yaml`, catalogs, evaluation, and dated `docs/` reports | Machine-checkable package inventory and scoped claims |

The manifest's `always_load` entry keeps the session baseline as the only global DevBrain startup file. Do not solve a missing route by loading every core module or skill at session start. Expand the baseline only when a rule must reliably apply before task classification and cannot remain in a selective owner.

## Canonical ownership

| Concern | Canonical owner |
|---|---|
| Precedence, session loading, global boundaries | `runtime/session-baseline.md` |
| Task routing | `runtime/task-map.md` |
| Mixed-skill selection | `runtime/skill-selection.md` and `runtime/routes/ownership-boundaries.md` |
| Engineering, collaboration, and UI/UX principles | `core/` |
| Cross-cutting safeguards and risk analysis | `safety/` |
| Task procedures | `workflows/` |
| Prompt shorthand | `prompts/commands.yaml` |
| Specialist behavior and supporting references | `skills/<skill>/` |
| Host loader content | `adapters/`; rendered by `install/` |
| Project facts and commands | The active project's `AGENTS.md` or `CLAUDE.md` |
| Optional project context domains | `project-templates/` and their corresponding project files |
| Package and behavior evidence | `evaluation/` |
| Maintainer onboarding and release history | `docs/` and `CHANGELOG.md` |

Markdown and YAML are the current operational source of truth. Duplicated safety boundaries in standalone skill files are intentional when needed to keep a skill safe and usable on its own. Other repeated guidance should link to its canonical owner rather than diverge.

## Portability and host integration

Skills are self-contained so their installed copies do not depend on repository-relative links. Codex and Claude Code use separate loader templates with the same operating guidance. The loader points to the checkout's baseline and task map; the installer reads the managed skill inventory from devbrain.yaml and copies those skill folders to the selected host profile.

The installer uses preflight, staging, integrity checks, backups, and managed text blocks to reduce partial updates and preserve personal instructions. It runs only when explicitly requested. Simulated-home checks validate target layout and preservation; they do not prove native host discovery or model behavior.

`runtime/full-context.md` and `runtime/core-compact.md` remain compatibility entry points for older loaders. There is no generated monolithic prompt to rebuild, no model binding, and no background runtime, database, or product CLI. Validators and benchmark tools are manual maintenance utilities.

The v2 labels on the loader and session baseline describe the compatible context format. The manifest owns the package version. DevBrain 4.0.0 contains 100 skills and 387 task contracts, with at least two positive and two boundary contracts per skill. The [web development guide](v4.0-web.md) explains how the specialists use the existing selective loading path. The [quality audit](v4.0-quality-audit.md) records every skill's source and routing evidence.

## Change propagation

Adding a skill affects more than its folder. Its name and description, catalog owner, task route, host metadata, installer package list, scenario coverage, test expectations, overview, and release evidence need to agree. The [skill-system guide](skill-system.md) gives the maintenance path. Changes to an existing module should update its canonical owner first, then only the navigation and checks that refer to it.

## Quality boundaries

The baseline remains the single always-loaded DevBrain module. Task routing, skill ownership, and optional references carry specialist detail. Project-specific facts stay in the project context instead of becoming universal DevBrain rules. Historical release evidence stays dated and scoped; current package structure is described by the [module ownership map](module-ownership.md), [skill-system guide](skill-system.md), and [3.3 production delivery guide](v3.3-production-delivery.md).

DevBrain guidance does not enforce filesystem or shell permissions. The host's sandbox and approval system owns those controls. See [security and privacy](security-and-privacy.md) for the trust boundary and [effectiveness and evidence](effectiveness-and-evidence.md) for what package checks do and do not establish.

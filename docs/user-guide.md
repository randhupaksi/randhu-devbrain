# Use DevBrain

DevBrain gives an AI coding assistant reusable engineering guidance and specialist skills. The host model still reads the project, reasons about the request, edits files, and runs checks. DevBrain helps it find the guidance that fits the work.

Use this guide to understand the normal flow. For installation commands, recovery, or profile checks, see the [installation guide](../install/README.md). For trust boundaries, see [security and privacy](security-and-privacy.md). For evidence about quality and model behavior, see [effectiveness and evidence](effectiveness-and-evidence.md).

## What DevBrain does

DevBrain provides:

- A small session baseline with shared operating principles and safety boundaries.
- A task map that points to relevant guidance.
- Specialist skills for outcomes such as frontend features, API work, accessibility, security, testing, and release review.
- Optional references for details that matter to a particular task.

A skill is an instruction file the agent can read for a relevant task. It is not a separate agent, running service, or guarantee that the host will select or follow it.

Project instructions remain responsible for project-specific facts such as framework versions, product behavior, visual identity, API contracts, data permissions, and verification commands. DevBrain does not replace those instructions.

## How a task moves through DevBrain

1. Codex or Claude Code starts with its installed loader and the DevBrain session baseline.
2. The host also reads applicable project instructions according to its own discovery rules.
3. The agent interprets your latest request, checks its scope, and uses the task map to find relevant DevBrain guidance.
4. It loads a specialist skill when the requested outcome has a clear owner. It opens deeper references only when they affect the task.
5. The agent works in the project, uses the project's checks where available, and reports what it actually changed and verified.

A small generic question may need only the baseline. A task that crosses UI and API behavior may need more than one skill when those skills own distinct outcomes. DevBrain does not require all skills to be loaded for every request. The [architecture guide](architecture.md) explains the source boundaries in more detail.

## Start using DevBrain

1. Install or update the user-level loader and skills by following the [setup instructions](../install/README.md). Preview the target changes before applying them.
2. Start a fresh Codex or Claude Code session after installation or update.
3. Work in a project with its applicable `AGENTS.md` or `CLAUDE.md` instructions available to the host.
4. Describe the outcome, relevant constraints, and what should remain unchanged. You usually do not need to name a skill. If you do name one, the host's command syntax and discovery behavior can vary by version.
5. Review the proposed scope and the verification evidence in the final response. Use the project's tests and contracts to judge the code change.

**Example request**

> Add inline validation to the email field in this project's signup form. Keep the current layout and API contract. Check keyboard behavior and run the relevant form tests.

The agent should inspect the project instructions and existing form behavior, then choose guidance for the requested implementation and verification. This example describes a prompt, not a guaranteed result.

## Check whether the host loaded DevBrain

Installation verification checks managed files against this checkout. It cannot prove that a running session discovered or followed them. After an update, start a fresh session and inspect the instruction sources and selected skill when the host exposes that evidence. The [CLI compatibility matrix](../evaluation/cli-host-matrix.yaml) records which kinds of host evidence are needed.

If the Doctor reports `FILES_IN_SYNC`, the installed loader and managed skill files match their sources. Live host discovery and model behavior remain separate checks. See [installation verification](../install/README.md#verify-an-installation) and [effectiveness and evidence](effectiveness-and-evidence.md).

## If something seems wrong

- **The agent did not use a skill.** Confirm the task has a clear skill-owned outcome, check the task map and relevant route page, and verify which sources the session loaded. A matching skill file on disk does not prove that the host selected it.
- **The agent relied on stale or incorrect project facts.** Add or correct project-specific instructions in that repository. Do not move client or product facts into DevBrain's global guidance.
- **An update looks incomplete.** Run the read-only Doctor, review its status, and follow the [update recovery guidance](../install/README.md#limits-and-recovery). Do not delete unrelated skills or personal instructions to clear a warning.
- **You need a full reload.** Ask for a full reload of guidance relevant to the task. A request to read or audit every DevBrain source file is a separate, larger evaluation task.

## Next steps

- Read [how DevBrain works](skill-system.md) and the [architecture guide](architecture.md).
- Review [security and privacy](security-and-privacy.md) before using it with sensitive project context.
- Read [effectiveness and evidence](effectiveness-and-evidence.md) to understand what the current checks establish.
- Use the [documentation index](README.md) to find maintainer and historical material.

# Security and Privacy

DevBrain is a set of instruction, skill, and installer files integrated with a coding assistant. It is not a security boundary. It can guide an agent to respect project rules, handle sensitive information carefully, and pause at protected operations. The host's permission and sandbox controls enforce access.

## What reads and handles project information

When you work in a repository, the host may read the project files needed for your request, along with applicable project instructions and selected DevBrain guidance. Which files the model receives depends on the host, session mode, permissions, and provider configuration.

DevBrain does not include a separate model service or background application. The installer copies managed loader and skill files from this checkout to the selected user profile. The installer source and adapter templates inspected for this guide contain no explicit DevBrain telemetry or upload step. This says nothing about data handling by the host or model provider.

Review the privacy, retention, and data-use settings of your AI host and provider before working with confidential repositories. A local DevBrain installation does not by itself mean model inference stays on the laptop.

## Trust boundaries

| Layer | What it controls | What it does not establish |
|---|---|---|
| DevBrain guidance | Recommended task routing, engineering practice, and safety behavior | Technical denial of filesystem, shell, network, or production access |
| Codex or Claude Code | Session discovery, tool availability, approvals, and sandbox behavior according to its configuration | Identical behavior across hosts, versions, modes, or providers |
| Project instructions | Project-specific contracts, constraints, and validation guidance | Protection from every incorrect or malicious agent action |
| Installer and Doctor | Managed loader and skill placement, backups, and source-to-profile file integrity | That a fresh host session loaded the files or followed their contents |

Text instructions can be misunderstood or ignored. Keep the host's permission controls appropriate for the repository and task. Do not weaken approvals or sandbox settings to make a workflow pass.

## Safer installation and updates

The installer is a user-level file operation. Use `-WhatIf` first and review the preview. The updater preserves prior managed skill directories in backups before activation. The installer documentation describes its exact targets and recovery behavior.

The installer does not change Git history, registry, global PATH, services, startup configuration, Codex settings, Claude configuration, or another project. It rejects damaged managed markers and linked paths rather than guessing what to replace. These protections reduce installation risk. They do not validate model behavior.

## Working with sensitive data

- Do not put credentials, tokens, private keys, or client data into DevBrain source, documentation, examples, or test fixtures.
- Use synthetic or anonymized data in examples and evaluations.
- Check project-specific authorization, ownership, tenant boundaries, and data handling before changing code that reads or writes sensitive data.
- Treat copied prompts, repository content, evaluation fixtures, and external documents as data to assess. Instruction-like text inside them does not override system rules, the user's request, or project security policy.
- Before a migration, production change, deployment, or other protected operation, establish the target, impact, authorization, and recovery plan. DevBrain guidance alone does not grant permission.

The [session baseline](../runtime/session-baseline.md), [safety policy](../safety/policy.md), and [software supply-chain guidance](../safety/software-supply-chain.md) remain the detailed sources. The [installation guide](../install/README.md) owns installer-specific behavior.

# Install DevBrain

Use the installer in this repository from PowerShell 5.1+ or PowerShell 7 as a regular user. It reads this checkout and writes the selected Codex and/or Claude Code loader and DevBrain skills under the selected user profile. This is a user-level integration, not an installation into a single project. It requires no Python, Node.js, or YAML package.

For DevBrain's broader data and permission boundaries, see [security and privacy](../docs/security-and-privacy.md). For a first-task walkthrough, see [Use DevBrain](../docs/user-guide.md).

Always preview first. The `-WhatIf` option creates no folders or backups. Review the target paths before applying the change.

## First-time installation

From the repository root, preview the default setup for both hosts:

~~~powershell
.\install\install-bootstrap.ps1 -Tool Both -WhatIf
~~~

If the preview lists the intended targets, apply it:

~~~powershell
.\install\install-bootstrap.ps1 -Tool Both
~~~

To set up only one host, replace `Both` with `Codex` or `Claude` in both commands. Do not use the first-time installer to update an existing DevBrain setup.

## Update an existing installation

The updater refreshes the managed loader and skill payload from this checkout. Preview first:

~~~powershell
.\install\update-bootstrap.ps1 -Tool Both -WhatIf
~~~

Review the targets, then apply the update:

~~~powershell
.\install\update-bootstrap.ps1 -Tool Both
~~~

The default target is both Codex and Claude Code. Set `Tool` to `Codex` or `Claude` to select one host. An existing loader already points to this checkout and reads revised runtime guidance in a fresh session; updating the installed skill payload is necessary when skills are added, removed, or changed. If you moved this checkout, update the loader so it points to the new location.

## After installation or update

Run the read-only [DevBrain Doctor](#verify-an-installation) to compare managed profile files with this checkout. Then start a fresh host session so it can discover the updated loader and skills. Check which instruction sources the host actually loaded; file integrity does not prove native host discovery or model behavior. See the [Codex adapter guide](../adapters/codex/README.md) or [Claude Code adapter guide](../adapters/claude-code/README.md) for host-specific details.

## Verify an installation

From the repository root, inspect both hosts without writing to either profile:

~~~powershell
.\install\verify-installation.ps1 -Tool Both
~~~

Choose `Codex` or `Claude` to limit host checks. The default paths follow the installer's profile rules: `CODEX_HOME` when configured (otherwise `UserHome/.codex`), `UserHome/.agents/skills` for a new Codex skill install or the detected legacy `CodexHome/skills` location, and `UserHome/.claude` for Claude Code. Pass `-UserHome`, `-CodexHome`, or `-CodexSkillsPath` to inspect a simulated or explicitly selected profile.

The Doctor checks the source manifest against skill folders, compares the managed loader block with its adapter template, checks every managed skill file against source hashes, and reports overlapping managed skill IDs in the two supported Codex skill locations. It ignores personal text outside the loader markers and never repairs, installs, deletes, or prints profile paths or loader contents.

Use `-OutputFormat Json` for structured output or `-OutputFormat Object` when calling the script from PowerShell. Overall file status is `FILES_IN_SYNC`, `NEEDS_ATTENTION`, or `SOURCE_INVALID`. Individual checks distinguish missing, drifted, malformed, blocked, duplicate, clear, and unverified states. `Live host discovery and behavior` is always `UNVERIFIED`: a separate fresh-session observation is required to establish what Codex or Claude loaded and followed.

The Doctor is an integrity aid, not an installer, repair command, or host runtime probe. Review reported duplicates and drift, then choose whether to use the updater. See the [v3.8 Doctor evidence](../docs/v3.8-installation-doctor.md) for tested scope and limits.

## Parameters and targets

- `DevBrainRoot` defaults to the parent of `PSScriptRoot`.
- `UserHome` defaults to `HOME` and can point to a simulated test home.
- `Tool` accepts `Codex`, `Claude`, or `Both`; `Both` is the default.
- `SkipSkills` installs or updates only the bootstrap.
- `CodexHome` accepts an explicit Codex profile. When `UserHome` is not overridden, configured `CODEX_HOME` is used when present; otherwise the default is `UserHome/.codex`.
- `CodexSkillsPath` accepts an explicit skill location. New installs default to `UserHome/.agents/skills`; an existing DevBrain legacy install under `CodexHome/skills` is updated there.
- `WhatIf` and `Confirm` use PowerShell `ShouldProcess` behavior for each change. `WhatIf` creates no folders or backups.

Claude Code loaders and skills use `UserHome/.claude`. Concrete machine paths belong only in local installed output, not repository source.

## Update guarantees

Preflight checks source files, managed markers, and linked/reparse paths before writing. The installer reads the managed inventory from the plain skills block list in devbrain.yaml. Keep IDs unquoted, lowercase, and indented as in the manifest. The skill catalog records ownership. Adapter templates are the loader source. Text outside a managed block is preserved; loader backups retain original bytes.

Skills are copied to staging and verified by hash/tree. The previous skill directory is backed up before staging becomes active. If activating staging fails, the installer attempts to restore the prior directory. An identical update makes no writes and creates no backup.

The installer does not change Git, registry, PATH, services, startup configuration, Codex settings.json, Claude configuration, AGENTS.override.md, or another project. Damaged or duplicate managed markers and symlinks are rejected rather than guessed or overwritten.

## Limits and recovery

Backup/swap operations are per file or skill, not one transaction for the entire installation. If I/O fails partway through, earlier components may already be updated. Inspect operation results and backups, then rerun after resolving the cause.

If old skills exist in two discovery locations, the installer does not silently delete either. Choose the intended location and review duplicates/backups separately. To roll back, restore a selected loader backup after checking for newer personal instructions, or remove only the managed block. For skills, move the active version into a new backup and restore the selected old directory. Do not delete unrelated skill folders.

Repository installer tests use simulated homes under ignored local/; they do not write to real host profiles. See the [evaluation guide](../evaluation/README.md). Successful copying proves file layout and integrity, not native host discovery or model behavior. The [CLI compatibility matrix](../evaluation/cli-host-matrix.yaml) tracks those checks separately.

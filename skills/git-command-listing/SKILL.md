---
name: git-command-listing
description: Draft shell-safe, text-only Git add, commit and push commands grouped by reviewable outcomes with specific Conventional Commit scopes. For split command lists, not a single subject or Git execution.
metadata:
  short-description: Draft copyable, feature-scoped Git commands
---

# Git Command Listing

Draft a reviewable command list from current repository evidence. Leave files, the index, refs and history untouched.

## Inspect the current state

- Confirm the repository root and inspect the branch/upstream, `git status --short --branch`, staged changes, unstaged changes, and relevant untracked files before proposing paths.
- Read diffs as needed to understand behavior and separate changes. Do not infer file contents or include ignored, unrelated, secret-bearing, or unidentified user changes.
- Preserve the index. A `git commit` includes every currently staged change, not only paths named in the latest `git add`. If unrelated or unidentified files are already staged, call that out and do not present a commit command as isolated from them.

## Split changes into commits

- First identify the independently reviewable outcomes requested by the user or evidenced by the diff, then map exact paths to those outcomes. Commit boundaries follow outcome granularity, not a broad parent category. If the request names separate outcomes, create a separate candidate group for each even when they belong to the same screen, subsystem, or type of work. For example, hover/active feedback, touch-friendly mobile behavior, and responsive layout are separate outcomes; do not merge them under a general label such as “UI polish.”
- A broad project area, release, milestone, PR, or umbrella task is not by itself one commit outcome. Do not merge independent outcomes just because they share one of these labels. Use a release-wide commit only when the actual dependencies make the outcomes inseparable, and state that evidence rather than using the shared label as the reason.
- Make each commit one coherent, reviewable outcome, grouped by the specific feature or capability. Split independent features, fixes, refactors, tests, and documentation changes. Do not split merely by page section, folder, or file.
- Keep supporting files with the feature they enable. If separating them would leave a broken or misleading intermediate state, keep them together and briefly explain why.
- Before combining outcomes, map shared paths and their dependencies. A shared manifest, catalog, test inventory, or documentation file does not automatically justify combining every feature in the worktree. Keep a shared path in one group only; if it couples multiple outcomes and interactive hunk staging is disallowed, place it with the smallest complete integration bundle, name the affected outcomes and exact coupling, and keep unrelated outcome files separate where their commits remain complete. If a safe outcome-level split cannot be represented with the available non-interactive commands, state that limitation instead of silently collapsing the full task into one umbrella commit.
- Count relevant changed paths after excluding unrelated or unidentified work. Use that count as a sizing signal, not as a reason to invent files or split unrelated outcomes.
- Aim for at least four related changed paths per commit when the actual change set supports it. If a proposed group has only one path, check whether related implementation, test, configuration, or documentation paths belong with it. A one-path commit is an exception for a genuinely standalone single-path change; state that briefly instead of padding it with unrelated paths.
- A complete two- or three-path change is acceptable when that is its natural boundary, such as a focused CI workflow/configuration update. Do not split a coherent small change just to create more commits, and do not add unrelated files to reach four paths.
- For fewer than ten relevant changed paths, usually prefer one commit for one outcome or two for two independent outcomes. This sizing preference never overrides distinct outcomes the user named: if three independent outcomes can each form a complete commit, list three even when the total path count is under ten. More than two commits is allowed when the evidence shows more than two complete outcomes; there is no fixed maximum or required commit count.
- Check each proposed commit as a possible intermediate repository state. Keep required source, tests, config, lockfiles, migrations, and direct consumers together when splitting them would break a known build/test/compatibility contract. Order prerequisite changes before their consumers when separate commits remain complete. Use relevant repository CI/build instructions as evidence when available; do not claim CI passes unless its result was actually observed.
- A fully staged path belongs to one commit group. Do not repeat a full path in multiple `git add` groups. Keep all changes in one file in one group: this listing must not use interactive `git add -p`, because the output is intended to be a straightforward copyable command list. If hunks in one file cannot be assigned safely as a whole, explain the limitation and do not claim that the proposed groups isolate those changes.

## Write the command list

For every group, show a numbered, human-readable feature/change name, a short outcome summary when useful, exactly one `git add --` command containing all exact paths for that group, and one specific English Conventional Commit subject in `type(scope): outcome` form. Use imperative outcome wording. Do not spread one commit group across multiple `git add` commands merely to shorten the line; a long but valid path list stays in one command. Split it only if the user's shell command-length limit requires it, and explain that constraint.

### Git command style and repository location

- Use direct `git add -- ...` and `git commit -m ...` commands. Do not prefix these subcommands with `git -C` or `git -c`; the command list should not require a follow-up instruction to replace those forms.
- Run each command from the root of the repository it affects, and express staged paths relative to that repository root. If the current directory is already that root, do not add navigation commands.
- When a command block spans repositories, group all commits for each repository inside one shell-native location block, then return to the starting directory before the next repository. Use `Push-Location`/`Pop-Location` in PowerShell, `pushd`/`popd` in `cmd.exe`, or a subshell that enters the repo in POSIX shells. Keep the Git commands themselves as ordinary `git add`, `git commit`, and `git push` commands.
- Put pushes after all commit groups. Include one push from each affected repository when the listing spans multiple repositories; use only an observed upstream and report uncertainty instead of guessing.

The scope inside the parentheses must name the concrete product capability, feature, subdomain, or configuration responsibility evidenced by the diff. Prefer a specific lower-case kebab-case scope such as `student-enrollment`, `referral-invites`, `ui-interaction-feedback`, `mobile-touch-actions`, `responsive-layout`, `admin-usage-analytics`, or `ci-dependency-cache`. Give separate outcomes their own scopes; do not use one broad scope such as `ui`, `dashboard`, `frontend`, or `skill-system` to cover unrelated groups. Do not use only a repository/app name, folder name, or generic technical surface/layer such as `api` or `backend` when the affected capability can be named. A change spanning UI and API keeps the feature scope. Follow project conventions where they do not conflict with the user's explicit preference for a specific scope.

Put the complete command listing in one fenced code block for the user's shell. Inside the block, include only shell comment headings, blank lines, repository-location commands when needed, and exact Git commands; add no explanatory prose or Markdown headings. Use `# 1. <change name>` for PowerShell and POSIX shells such as Git Bash; use `REM 1. <change name>` for `cmd.exe`. Each group contains its `git add --` and `git commit -m` lines. Put pushes after all groups as described above. This lets a user copy the block without section labels being interpreted as commands.

Use exact paths from the worktree. Quote paths when needed for the user's shell. Never use `git add .`, `git add -A`, broad wildcards, generic subjects such as `update dashboard`, or a guessed branch/remote. After all commit groups, show one `git push` from each affected repository as text; if an upstream is unknown, say so rather than inventing a remote or branch.

Example shape:

```powershell
# 1. Add date filtering to admin usage analytics
git add -- "src/features/admin-usage-analytics/DateRangeFilter.tsx" "src/features/admin-usage-analytics/useUsageMetrics.ts" "src/features/admin-usage-analytics/analytics.test.ts" "docs/admin-usage-analytics.md"
git commit -m "feat(admin-usage-analytics): add date-range filtering"

# 2. Cache dependencies in the CI workflow
git add -- ".github/workflows/quality.yml" "package.json" "package-lock.json"
git commit -m "ci(dependency-cache): cache package installs"

# Push completed commits from this repository
git push
```

For a workspace with two repositories, use location commands around the direct Git commands. This PowerShell example keeps each path relative to the repository being staged:

```powershell
# 1. Add scoped API reads
Push-Location ".\qplus-api"
git add -- "internal/modules/kyc/dashboard.go" "internal/modules/kyc/dashboard_summary_test.go"
git commit -m "feat(kyc-operations): add scoped dashboard reads"
Pop-Location

# 2. Render dashboard summaries
Push-Location ".\qplus-dashboard"
git add -- "src/features/dashboard/KycWidgets.tsx" "src/features/dashboard/kyc-queries.ts"
git commit -m "feat(dashboard-kyc): render scoped summaries"
Pop-Location

# Push completed commits from each repository
Push-Location ".\qplus-api"
git push
Pop-Location
Push-Location ".\qplus-dashboard"
git push
Pop-Location
```

Replace example paths and outcomes with observed changes. If the user asks only for one commit message, provide only the subject and do not activate this broader workflow. If the user explicitly asks to execute Git operations, stop using this listing workflow and apply the separate safety and authorization rules for each operation; skill invocation itself grants no permission.

## Conditional handoffs

- Use it only for a separately requested release or pipeline outcome. Pass the exact outcome groups and uncommitted text-only scope. The command list itself does not authorize staging or pushing. Route the separate outcome to `ci-cd-release-engineering`.

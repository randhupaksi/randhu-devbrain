---
name: git-command-listing
description: Draft shell-safe, text-only Git add, commit and push commands with balanced grouping: combine compatible small changes, keep substantial outcomes separate, and present every repository in one final command block.
metadata:
  short-description: Balance small changes into reviewable commits
---

# Git Command Listing

Draft a reviewable command list from current repository evidence. Leave files, the index, refs and history untouched.

## Inspect the current state

- Confirm the repository root and inspect the branch/upstream, `git status --short --branch`, staged changes, unstaged changes, and relevant untracked files before proposing paths.
- Read diffs as needed to understand behavior and separate changes. Do not infer file contents or include ignored, unrelated, secret-bearing, or unidentified user changes.
- Preserve the index. A `git commit` includes every currently staged change, not only paths named in the latest `git add`. If unrelated or unidentified files are already staged, call that out and do not present a commit command as isolated from them.

## Split changes into commits

- First identify the complete, independently understandable changes requested by the user or evidenced by the diff, then map exact paths to them. Do not default to one commit per feature: balance group size as well as meaning.
- Treat a change of one to three relevant paths as a small candidate. Within the same repository, combine multiple small candidates into one reviewable commit when their risk, dependencies, and review context are compatible. Name every included feature or outcome in the commit subject. For example, three independent two-file improvements can form one six-path commit instead of three tiny commits.
- Aim for roughly four to eight paths in a balanced group when the available changes support it. This is a sizing guide, not a quota. If several small outcomes grow beyond that range, group them by evidenced product area or review context and make more than one balanced group. Do not pad a group with unrelated files just to reach a count.
- Treat four or more paths as a signal that an outcome may be substantial. Keep a self-contained feature with several implementation/supporting paths in its own commit when combining it would make review harder. Do not attach small changes to a large feature just to increase the small group's size, and do not split a large feature merely to make commit counts look balanced.
- A one-to-three-path commit is acceptable when the change is genuinely isolated: no compatible small outcome exists in that repository, the files have a distinct dependency or risk boundary, or combining them would make the commit misleading or unsafe. Briefly state the observed reason in prose outside the command block.
- A repository boundary always ends a candidate group. A broad project area, release, milestone, PR, or umbrella task is not by itself a reason to combine substantial independent outcomes. Do combine small changes when the resulting commit remains understandable and safe, even if its subject names multiple small outcomes.
- Do not split changes merely by page section, folder, or file. Keep supporting files with the outcomes they enable. If separating files would leave a broken or misleading intermediate state, keep them together and briefly explain why.
- Count relevant changed paths after excluding unrelated or unidentified work. Check whether each small candidate can be safely batched with another small change before leaving it as a one-to-three-path commit.
- Before combining candidates, check their repository, dependencies, review risk, and shared-file relationships. Shared paths belong to one commit group only. If several outcomes change the same file and interactive hunk staging is disallowed, keep those outcomes together rather than repeating the full path or claiming an isolated split.
- If a common scope accurately covers a small multi-feature group, use it. If not, omit the scope instead of inventing a misleading one; the commit subject must still name the included outcomes clearly.
- Check each proposed commit as a possible intermediate repository state. Keep required source, tests, config, lockfiles, migrations, and direct consumers together when splitting them would break a known build/test/compatibility contract. Order prerequisite changes before their consumers when separate commits remain complete. Use relevant repository CI/build instructions as evidence when available; do not claim CI passes unless its result was actually observed.
- A fully staged path belongs to one commit group. Do not repeat a full path in multiple `git add` groups. Keep all changes in one file in one group: this listing must not use interactive `git add -p`, because the output is intended to be a straightforward copyable command list. If hunks in one file cannot be assigned safely as a whole, explain the limitation and do not claim that the proposed groups isolate those changes.

## Write the command list

For every group, show a numbered, human-readable feature/change name, a short outcome summary when useful, exactly one `git add --` command containing all exact paths for that group, and one English Conventional Commit subject. Use imperative outcome wording. For a grouped small-change commit, the subject must name all included outcomes. Use `type(scope): outcome` when a truthful shared scope exists; otherwise use `type: outcome`. Do not spread one commit group across multiple `git add` commands merely to shorten the line; a long but valid path list stays in one command. Split it only if the user's shell command-length limit requires it, and explain that constraint.

### Git command style and repository location

- Use direct `git add -- ...` and `git commit -m ...` commands. Do not prefix these subcommands with `git -C` or `git -c`; the command list should not require a follow-up instruction to replace those forms.
- Run each command from the root of the repository it affects, express staged paths relative to that root, and show the repository's absolute path from its drive or filesystem root.
- Put every repository and every commit group in one final fenced code block. For PowerShell, enter each repository with `cd "C:/.../project"`; do not use `Set-Location`, `Push-Location`, or `Pop-Location`. For `cmd.exe`, use `cd /d "C:/.../project"`. For POSIX shells, use `cd "/absolute/path/to/project"`. Put the relevant absolute `cd` before each repository's numbered groups. Keep Git commands as ordinary `git add`, `git commit`, and `git push` commands.
- Put pushes after all commit groups. Include one push from each affected repository when the listing spans multiple repositories; use only an observed upstream and report uncertainty instead of guessing.

For a single-outcome commit, the scope inside the parentheses must name the concrete product capability, feature, subdomain, or configuration responsibility evidenced by the diff. Prefer a specific lower-case kebab-case scope such as `student-enrollment`, `referral-invites`, `ui-interaction-feedback`, `mobile-touch-actions`, `responsive-layout`, `admin-usage-analytics`, or `ci-dependency-cache`. Do not use one broad scope such as `ui`, `dashboard`, `frontend`, or `skill-system` to cover unrelated substantial groups. Do not use only a repository/app name, folder name, or generic technical surface/layer such as `api` or `backend` when the affected capability can be named. A small batch may name multiple outcomes in its subject; use a shared scope only when it is accurate. Follow project conventions where they do not conflict with the user's explicit preference for a specific scope.

Put the complete command listing in one fenced code block for the user's shell. Inside the block, include only shell comment headings, blank lines, repository-location commands when needed, and exact Git commands; add no explanatory prose or Markdown headings. Use `# 1. <change name>` for PowerShell and POSIX shells such as Git Bash; use `REM 1. <change name>` for `cmd.exe`. Each group contains its `git add --` and `git commit -m` lines. Put pushes after all groups as described above. This lets a user copy the block without section labels being interpreted as commands.

Use exact paths from the worktree. Quote paths when needed for the user's shell. Never use `git add .`, `git add -A`, broad wildcards, generic subjects such as `update dashboard`, or a guessed branch/remote. After all commit groups, show one `git push` from each affected repository as text; if an upstream is unknown, say so rather than inventing a remote or branch.

Use one code block even when the request spans multiple repositories. This PowerShell example batches three small, two-path dashboard improvements into one six-path commit and keeps a substantial API feature separate:

```powershell
cd "C:/workspace/sewakos-dashboard"

# 1. Bundle small room, booking, and maintenance improvements
git add -- "src/features/rooms/RoomFilters.tsx" "src/features/rooms/RoomFilters.test.tsx" "src/features/bookings/BookingStatus.tsx" "src/features/bookings/BookingStatus.test.tsx" "src/features/maintenance/MaintenanceEmptyState.tsx" "src/features/maintenance/MaintenanceEmptyState.test.tsx"
git commit -m "feat: improve room filters, booking status, and maintenance empty state"

cd "D:/workspace/sewakos-api"

# 2. Add the larger maintenance request workflow
git add -- "internal/maintenance/handler.go" "internal/maintenance/service.go" "internal/maintenance/repository.go" "internal/maintenance/handler_test.go" "internal/maintenance/service_test.go"
git commit -m "feat(maintenance-requests): add repair request workflow"

# Push completed commits after all repositories are committed
cd "C:/workspace/sewakos-dashboard"
git push
cd "D:/workspace/sewakos-api"
git push
```

Replace example paths and outcomes with observed changes. If the user asks only for one commit message, provide only the subject and do not activate this broader workflow. If the user explicitly asks to execute Git operations, stop using this listing workflow and apply the separate safety and authorization rules for each operation; skill invocation itself grants no permission.

## Conditional handoffs

- Use it only for a separately requested release or pipeline outcome. Pass the exact outcome groups and uncommitted text-only scope. The command list itself does not authorize staging or pushing. Route the separate outcome to `ci-cd-release-engineering`.

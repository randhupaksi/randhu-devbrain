# Multi-brief Coordination

Use this workflow when the user has several distinct requested outcomes, gives an explicit order such as FIFO, queues work behind an active task, or asks to coordinate changes in a shared repository across sessions. A single feature with ordinary implementation steps does not need a separate queue.

## Keep an active-session work list

Maintain only the information needed to complete and report the accepted work:

| Item | Order/dependency | State | Scope or latest decision | Evidence | Next action |
|---|---|---|---|---|---|
| Short outcome | Position and prerequisite | QUEUED, ACTIVE, BLOCKED, IMPLEMENTED, VERIFIED, or CANCELLED | Relevant constraint or correction | Changed path or observed check | Smallest authorized step |

Keep implementation state separate from check evidence. For example, an implemented UI change may still have visual verification marked NOT_RUN. Use workflows/impact-to-evidence.md for acceptance IDs and evidence on substantial outcomes.

Keep the work list in active conversation context. Do not create a task file, background process, reminder, or progress percentage by default. Persist it only when the user requests a durable artifact or the deliverable requires one. Never imply work continues after the active session unless a real process is running.

## Classify each new message

- A **correction** replaces the affected detail of an active item. Preserve unrelated requirements.
- A **scope addition** extends an item when it belongs to the same outcome. Add it to that item's acceptance criteria.
- A **new brief** becomes a separate queued item unless the user explicitly changes the current order.
- A **reprioritization** changes only the order the user names.
- A **cancellation** marks the named item cancelled and preserves independent items and decisions.
- A **side question** is answered in its requested scope. Resume the active item afterward when the user has not paused, replaced, or cancelled it.

If the message changes the main goal, follow the latest instruction and update only the affected items. Do not treat an older handoff or queue entry as new authorization.

## Work in order and protect shared state

1. Confirm the active repository and inspect current status/diff before changing a target that may have other work in progress.
2. Follow explicit FIFO order and prerequisites. Do not skip an item merely because another topic appeared in the conversation.
3. Before editing a shared file or component, inspect the relevant existing changes and consumers. A dirty worktree alone does not block unrelated safe work.
4. If a concurrent change overlaps the same behavior or lines, preserve the observed edits and resolve only the supported scope. Do not claim who caused a change without evidence. Pause only the affected action if the overlap prevents a safe decision, while continuing independent work.
5. Recheck whether earlier results are still current after a relevant file or contract changes. A test result from an earlier state is historical until it covers the current state.

This workflow coordinates observable work in the current repository and conversation. It does not monitor other sessions or provide a lock on shared files.

## Report progress and resume

At a meaningful milestone or when asked, report the active item, completed items, queued or blocked work, checks actually run, and the next step. Use observed status and outcomes. Avoid guessed percentages or vague completion claims.

When the user requests a handoff or context loss requires a resume, include the ordered work list, latest decisions, current repository evidence, and next action in workflows/session-continuity.md. A handoff does not persist a file unless requested and does not carry authorization for a new action.

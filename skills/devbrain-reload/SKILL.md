---
name: devbrain-reload
description: Reload DevBrain's current baseline after context loss and selectively load guidance relevant to the stated task. Use for ordinary or quick reload requests; a complete task-scoped reload belongs to devbrain-full-reload.
metadata:
  short-description: Reload DevBrain selectively
---

# DevBrain Reload

This skill handles **ordinary, selective reloads**. Use it when the user says “reload DevBrain”, “reload biasa”, or asks to refresh DevBrain context without explicitly requesting a full reload. When the user explicitly requests “full reload” or “full load DevBrain”, route to `devbrain-full-reload`, which fully loads task-relevant guidance without scanning unrelated DevBrain material.

## Reload selectively

1. Confirm the DevBrain root from the active loader or current DevBrain repository; do not search unrelated locations.
2. Refresh the baseline when requested explicitly, when it changed, or when active guidance is missing or uncertain. For an update-driven refresh with a reliable change list for the active DevBrain root and revision, reread only changed guidance already in use and any newly relevant sources. A docs-only change needs no operational reads unless documentation is in scope. If the change list or active context is uncertain, refresh the baseline and route the stated task normally.
3. For a stated task, use the routing index and matching pages when selection is needed. Reuse unchanged guidance that is still active. If an installed skill copy may differ from the checkout, identify which source was read and leave install status unverified.
4. Without a stated task, complete the applicable baseline refresh and ask for task details only if needed to proceed.

Do not scan the whole DevBrain tree, load all skills, or read docs/evaluation/templates merely because the user said “reload”. Do not load the separate full-reload skill unless full scope was explicitly requested.

## Boundaries and report

- Scope every read to DevBrain. This skill does not recover prior conversation history, inspect another project, install/update DevBrain, or change files/settings.
- Report briefly that selective reload is complete and name sources refreshed, reused or still unverified. Mention the DevBrain version only if already available or cheap to confirm from its manifest.
- Be clear that missing chat or project details are not stored in DevBrain and must be supplied again if needed.

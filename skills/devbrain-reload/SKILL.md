---
name: devbrain-reload
description: Reload DevBrain's current baseline after context loss and selectively load only guidance relevant to the stated task. Use for ordinary or quick reload requests; a full source scan belongs to devbrain-full-reload.
metadata:
  short-description: Reload DevBrain selectively
---

# DevBrain Reload

This skill handles **ordinary, selective reloads only**. Use it when the user says “reload DevBrain”, “reload biasa”, or asks to refresh DevBrain context without explicitly requesting a full load. When the user explicitly requests “full reload” or “full load DevBrain”, route to `devbrain-full-reload` instead.

## Reload selectively

1. Confirm the DevBrain root from the active loader or current DevBrain repository; do not search unrelated locations.
2. Read the current `runtime/session-baseline.md` from that root to refresh global precedence, safety, collaboration, and operating rules.
3. Read `runtime/task-map.md`, then load only the core modules, workflows, safety guidance, and skill relevant to a task the user has actually stated and that remains available.
4. If no task context is available, stop after the global reload. Ask only for the missing task details needed to proceed; do not invent or reconstruct them from unrelated project files.

Do not scan the whole DevBrain tree, load all skills, or read docs/evaluation/templates merely because the user said “reload”. Do not load the separate full-reload skill unless full scope was explicitly requested.

## Boundaries and report

- Scope every read to DevBrain. This skill does not recover prior conversation history, inspect another project, install/update DevBrain, or change files/settings.
- Report briefly that selective reload is complete and name the baseline plus task-specific modules actually read. Mention the DevBrain version only if already available or cheap to confirm from its manifest.
- Be clear that missing chat or project details are not stored in DevBrain and must be supplied again if needed.

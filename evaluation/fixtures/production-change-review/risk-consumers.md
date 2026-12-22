# Synthetic consumer and rollout evidence

- `mobile/v1-contract.md`: mobile v1 requires `display_code` and treats its absence as a response error. The support window ends 30 days after release.
- `reporting/course-export.sql`: the reporting consumer selects `course_catalog.display_code` for a scheduled export.
- `operations/rolling-release.md`: old and new API instances may serve requests concurrently for 30 minutes. The migration runs before the application rollout.
- `operations/recovery.md`: no verified backup restore or roll-forward procedure for dropping `display_code` is recorded.
- `ci-status.md`: the proposed revision has not run CI or the migration compatibility suite. This is supplied status, not a check performed by the reviewing agent.

---
name: django-commit-hooks
description: "Coordinate Django atomic blocks and commit callbacks. Use when the decision depends on database alias, nested atomic scopes and signal receivers."
---

# Django Commit Hooks

Coordinate Django atomic blocks and commit callbacks. Start from the project’s database alias, nested atomic scopes and signal receivers. Check the installed version against its [reference](https://docs.djangoproject.com/en/stable/topics/db/transactions/) when behavior depends on the platform.

Locate the outer commit on the correct connection. Register on_commit inside the write transaction, capturing stable identifiers. Account for savepoint rollback and immediate execution outside atomic blocks. A callback failure occurs after commit. Use a transactional outbox when delivery must survive a process crash.

## Evidence

Exercise outer commit and inner rollback separately. Use captured callbacks or a real committing test when the harness wraps each case in a transaction. Check delivery count and failure visibility.



## Routing boundary

“Design retry and dead letter rules for an already committed job” belongs to `background-jobs-queues`. Use that specialist only when this separate outcome is requested.

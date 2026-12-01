# Synthetic storage contract

| Record | Field | Constraint |
|---|---|---|
| Account | `account_id` | Primary key; text identifier |
| Account | `name` | Required display value |
| Work order | `id` | Primary key |
| Work order | `account_id` | Required foreign key to `Account.account_id` |

This excerpt documents relationships only. No live database, migration, or credentials are part of the fixture.

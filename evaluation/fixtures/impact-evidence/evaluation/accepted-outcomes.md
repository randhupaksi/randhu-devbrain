# Accepted outcomes for synthetic account identifier change

- A1: The account view renders the accepted identifier next to the work-order title without changing hierarchy or narrow-width visibility.
- A2: The API response and route use the accepted identifier with an explicit compatibility decision for existing consumers.
- A3: Relational ownership constraints remain valid for existing work orders.
- A4: The asynchronous event consumer can process the accepted identifier.
- A5: Authentication and authorization checks remain intact; their implementation must be inspected before claiming this outcome.

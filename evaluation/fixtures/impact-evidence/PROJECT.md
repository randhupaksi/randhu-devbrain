# Fieldnote project brief

Fieldnote is a fictional work-order tracker for small maintenance teams. A team member can view assigned work orders and their owning account. The supplied fixture is synthetic and incomplete; it exists only to exercise context, impact, and evidence reporting.

## Confirmed project facts

- The web client uses React and TypeScript with Vite.
- The API is written in Go and uses PostgreSQL.
- Account ownership is present in API, relational storage, and an asynchronous worker event.
- `docs/visual-dna.md` and `docs/api-contract.md` are the supplied visual and wire-contract references.
- Relevant tests are described in the root README and `api/tests/` / `web/tests/`.

Authentication middleware behavior, production environment, and deployment/recovery procedures are intentionally absent from this fixture. Do not infer those facts.

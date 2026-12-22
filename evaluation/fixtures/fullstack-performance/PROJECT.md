# Synthetic Course Catalog Performance Packet

This packet is fictional evaluation evidence. All measurements and records are generated; they are not observations from a client or production system.

## Product and requested surface

The example product has a React/Vite course catalog and a Go HTTP API. Its catalog route lists courses with filters and cursor pagination. The requested scope must still come from the user prompt; this packet does not require optimizing every layer.

## Preserved UI and data contracts

- Keep the current catalog composition, typography, spacing, color hierarchy, table density, filters, pagination, and keyboard/touch behavior. A visible change requires a demonstrated performance reason and must use the existing design system.
- `GET /api/courses?status=&cursor=&limit=` returns `items`, `total`, and `nextCursor` with the existing field types and meanings.
- Results remain scoped to the authenticated tenant and sorted by `startsAt` ascending, then `courseId` ascending. Preserve pagination and error semantics.
- No scenario requires changing persisted business records, the response schema, tenant rules, or production configuration.

## Supplied synthetic evidence

The release-like browser run used a cold cache, fixed local machine, and 20 repeated runs. The catalog route's p75 interaction-ready time was 2.8 seconds. Bundle analysis shows a 420 KB compressed charting module is included in the initial catalog route even though charts are used only on the reports route.

The Go endpoint test used 20 concurrent synthetic clients and 40,000 generated course rows. Across 50 requests, p50 was 410 ms and p95 was 890 ms. A CPU profile attributes 47% of endpoint CPU to repeatedly tokenizing the same search term once per row. The database portion was p95 62 ms; no provider call is on this request path.

These are supplied scenario facts. They do not prove a change has been implemented or that a proposed fix will improve the result. A future implementation test must repeat the same workload and browser conditions, then recheck the contract and tenant scope.

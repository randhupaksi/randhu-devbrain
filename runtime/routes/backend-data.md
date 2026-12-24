# Backend, API and data routes

Paths are relative to the DevBrain root. Use the matching rows and follow their conditions for additional reads.

| Task / need | Modules to select | Primary skill when relevant |
|---|---|---|
| Requested backend/API feature | `core/api-backend-intelligence.md`, `workflows/api-feature.md`, `safety/data-and-api-protection.md` | `backend-feature-engineering`; external provider boundaries use `external-service-integrations` |
| Schema, transactions, migrations | `workflows/safe-data-migration.md`, `safety/data-and-api-protection.md` | `database-engineering`; execution keeps its existing approval boundary |
| API/backend performance or requested cross-layer/whole-application optimization | `core/performance.md`, `core/api-backend-intelligence.md`, `workflows/verification-reporting.md`, `safety/data-and-api-protection.md` | `fullstack-performance-optimization`; use `frontend-performance` for a narrow browser-only outcome and `database-query-optimization` for a measured query bottleneck |

| Requested outcome | Primary skill |
|---|---|
| Model-dependent features, retrieval, and output quality | `ai-application-engineering` |
| API shapes, compatibility decisions, and producer-consumer acceptance examples | `api-contracts` |
| Database query cost and result-preserving optimization | `database-query-optimization` |
| API/backend and cross-layer runtime performance optimization | `fullstack-performance-optimization` |
| Provider adapters and reliable inbound/outbound integration semantics | `external-service-integrations` |
| Durable work lifecycle, duplicate delivery, and failure recovery | `background-jobs-queues` |
| File validation, ownership, storage lifecycle, and protected delivery | `file-storage-uploads` |
| Live subscription lifecycle and loss/duplicate recovery | `realtime-systems` |
| Backend cache keys, freshness and consistency boundaries | `server-caching` |
| MCP server capability and tool contract design | `mcp-server-engineering` |

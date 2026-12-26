# Quality, security and operations routes

Paths are relative to the DevBrain root. Use the matching rows and follow their conditions for additional reads.

| Task / need | Modules to select | Primary skill when relevant |
|---|---|---|
| Testing strategy, coverage, or test repair as the outcome | `workflows/verification-reporting.md` | `testing-strategy` |
| Routine validation of another task | `workflows/verification-reporting.md` only when needed | No extra skill |
| Broad, implementation-requested quality cleanup of an existing web system across connected repositories | Project instructions, relevant route pages, contracts, and validation guidance | `web-project-quality-upgrade`; choose focused specialists for distinct outcomes |
| Action risk/approval analysis | `safety/policy.md`, `safety/risk-model.md`, `safety/data-and-api-protection.md` | None needed; application vulnerability review uses `application-security-review`, identity/access policy uses `auth-security` |
| Read-only review of specified local changes before a production action, including possible client/data impact | `safety/data-and-api-protection.md`, changed contracts and the relevant project rollout/recovery evidence | `production-change-review`; distinguish remote Git push from production deployment |
| Explicit production readiness or operational release review | `workflows/production-readiness-review.md`; use linked project runtime context when relevant | Match a distinct deliverable if needed |
| Third-party package, CLI, build plugin or skill trust assessment | `safety/software-supply-chain.md` | `technical-research` for an evidence-based comparison; `dependency-upgrades` for a chosen transition |

| Requested outcome | Primary skill |
|---|---|
| Identity, session lifecycle, access policy, and tenant isolation | `auth-security` |
| Evidence-backed vulnerability findings and scoped hardening | `application-security-review` |
| Browser journey evidence and maintainable end-to-end checks | `browser-e2e-testing` |
| Actionable findings on a bounded change and its consumers | `code-review` |
| Cross-boundary diagnosis and useful operational telemetry | `observability-debugging` |
| Reproducible pipeline artifacts, rollout readiness, and recovery plans | `ci-cd-release-engineering` |
| Dependency compatibility transition and reproducible resolution | `dependency-upgrades` |
| Reproducible local setup, service readiness and owned resource lifecycle | `developer-environment` |
| Agent evaluation design, repeated-run consistency, and comparative behavior evidence | `agent-evaluation-engineering`; `evaluation/repeatability-contract.yaml` when repeated observations are summarized |
| Hosted topology, resource lifecycle or infrastructure as code | `cloud-infrastructure-engineering` |
| Service objectives, failure behavior, capacity or recovery design | `reliability-engineering` |
